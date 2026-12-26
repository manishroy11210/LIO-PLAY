import { getApp, getApps, initializeApp, type FirebaseApp } from '@firebase/app';
import {
  FacebookAuthProvider,
  getAuth,
  GoogleAuthProvider,
  TwitterAuthProvider,
} from '@firebase/auth';
import {
  doc,
  enableNetwork,
  getDocFromServer,
  getFirestore,
  initializeFirestore,
  terminate,
  type Firestore,
  type Unsubscribe,
} from '@firebase/firestore';
import firebaseConfig from '../../firebase-applet-config.json';
import { reportClientConnectionError } from './clientMonitor';

type FirebaseSingletonCache = {
  app?: FirebaseApp;
  db?: Firestore;
  recoveryInstalled?: boolean;
};

const globalCache = (globalThis as unknown as { __lioFirebaseCache?: FirebaseSingletonCache })
  .__lioFirebaseCache ??
  ((globalThis as unknown as { __lioFirebaseCache: FirebaseSingletonCache }).__lioFirebaseCache = {});

const app: FirebaseApp =
  globalCache.app ?? (getApps().length > 0 ? getApp() : initializeApp(firebaseConfig));
globalCache.app = app;

function createFirestoreInstance(): Firestore {
  if (globalCache.db) return globalCache.db;
  try {
    globalCache.db = initializeFirestore(
      app,
      {
        // Reverse-proxy iframes (Cloud Run / AI Studio) can drop or reorder WebChannel
        // Watch acks, triggering Firestore TargetState (ca9) assertion failures.
        // Force HTTP long-polling and avoid multi-tab persistence lock races.
        experimentalForceLongPolling: true,
      },
      firebaseConfig.firestoreDatabaseId,
    );
  } catch {
    globalCache.db = getFirestore(app, firebaseConfig.firestoreDatabaseId);
  }
  return globalCache.db;
}

export const db = createFirestoreInstance();
export const auth = getAuth(app);
export const googleProvider = new GoogleAuthProvider();
export const facebookProvider = new FacebookAuthProvider();
export const twitterProvider = new TwitterAuthProvider();

let lastWakeAt = 0;
let firestoreCorrupted = false;
const reconnectHandlers = new Set<() => void>();

function installFirestoreAssertionRecovery(): void {
  if (typeof window === 'undefined' || globalCache.recoveryInstalled) return;
  globalCache.recoveryInstalled = true;

  const maybeRecoverFromAssertion = (rawMessage: string) => {
    if (firestoreCorrupted) return;
    if (
      !rawMessage.includes('INTERNAL ASSERTION FAILED') ||
      (!rawMessage.includes('ID: ca9') && !rawMessage.includes('ID: b815'))
    ) {
      return;
    }
    firestoreCorrupted = true;
    reportClientConnectionError({
      source: 'firestore',
      code: 'internal_assertion',
      message: rawMessage.slice(0, 240),
    });
    void terminate(db).catch(() => {});
    try {
      const key = 'lio_fs_assertion_recover_at';
      const now = Date.now();
      const prev = Number(sessionStorage.getItem(key) || 0);
      if (!Number.isFinite(prev) || now - prev > 30000) {
        sessionStorage.setItem(key, String(now));
        window.setTimeout(() => {
          window.location.reload();
        }, 150);
      }
    } catch {
      // Ignore storage restrictions
    }
  };

  window.addEventListener('error', (event) => {
    const msg =
      (event.error instanceof Error ? event.error.message : '') || String(event.message || '');
    if (msg) maybeRecoverFromAssertion(msg);
  });

  window.addEventListener('unhandledrejection', (event) => {
    const reason = event.reason;
    const msg = reason instanceof Error ? reason.message : String(reason || '');
    if (msg) maybeRecoverFromAssertion(msg);
  });
}

installFirestoreAssertionRecovery();

export function wakeFirestoreNetwork(options?: { forceEnableNetwork?: boolean }): void {
  if (firestoreCorrupted) return;
  const now = Date.now();
  if (now - lastWakeAt < 5000) return;
  lastWakeAt = now;

  // Only call enableNetwork when recovering from offline/sleep; calling it unconditionally
  // on tab focus restarts active Watch streams mid-flight and can desync Watch TargetState.
  if (options?.forceEnableNetwork) {
    enableNetwork(db).catch(() => {
      // Ignore transient network wake failures
    });
  }

  for (const fn of reconnectHandlers) {
    try {
      fn();
    } catch {
      // Ignore handler errors
    }
  }
}

export function resilientOnSnapshot(
  label: string,
  attach: (markHealthy: () => void, onError: (error: Error) => void) => Unsubscribe,
  onError?: (error: Error) => void,
): Unsubscribe {
  let active = true;
  let innerUnsub: Unsubscribe | null = null;
  let retryTimer: ReturnType<typeof setTimeout> | null = null;
  let attachTimer: ReturnType<typeof setTimeout> | null = null;
  let attempt = 0;

  const clearTimers = () => {
    if (retryTimer !== null) {
      clearTimeout(retryTimer);
      retryTimer = null;
    }
    if (attachTimer !== null) {
      clearTimeout(attachTimer);
      attachTimer = null;
    }
  };

  const detach = () => {
    clearTimers();
    if (innerUnsub) {
      const unsub = innerUnsub;
      innerUnsub = null;
      try {
        unsub();
      } catch {
        // Ignore unsubscribe error
      }
    }
  };

  const scheduleReconnect = (delayMs: number) => {
    if (!active || firestoreCorrupted) return;
    if (retryTimer !== null) return;
    retryTimer = setTimeout(() => {
      retryTimer = null;
      connect();
    }, delayMs);
  };

  const connect = () => {
    if (!active || firestoreCorrupted) return;
    detach();
    let failed = false;
    try {
      innerUnsub = attach(
        () => {
          attempt = 0;
        },
        (err) => {
          if (!active || failed) return;
          failed = true;
          const code = (err as { code?: string })?.code;
          const isPermissionDenied =
            code === 'permission-denied' || err.message.includes('Missing or insufficient permissions');
          console.warn(`${label} live sync paused:`, err.message);
          reportClientConnectionError({
            source: 'firestore',
            code: code || 'snapshot_error',
            message: `${label}: ${err.message}`,
          });
          onError?.(err);
          detach();
          if (isPermissionDenied && attempt >= 1) {
            return;
          }
          const delay = Math.min(30000, 4000 * Math.pow(2, Math.min(attempt, 3)));
          attempt += 1;
          scheduleReconnect(delay);
        },
      );
    } catch (err) {
      if (!active) return;
      const error = err instanceof Error ? err : new Error(String(err));
      const code = (error as { code?: string })?.code;
      const isPermissionDenied =
        code === 'permission-denied' || error.message.includes('Missing or insufficient permissions');
      console.warn(`${label} live sync attach failed:`, error.message);
      reportClientConnectionError({
        source: 'firestore',
        code: code || 'snapshot_attach_error',
        message: `${label}: ${error.message}`,
      });
      onError?.(error);
      if (isPermissionDenied && attempt >= 1) {
        return;
      }
      const delay = Math.min(30000, 4000 * Math.pow(2, Math.min(attempt, 3)));
      attempt += 1;
      scheduleReconnect(delay);
    }
  };

  const handleReconnect = () => {
    if (!active || firestoreCorrupted) return;
    if (!innerUnsub && retryTimer !== null && attachTimer === null) {
      attempt = 0;
      clearTimers();
      // Slight stagger so simultaneous listener recoveries don't spike Watch target allocation
      attachTimer = setTimeout(() => {
        attachTimer = null;
        connect();
      }, 150);
    }
  };

  reconnectHandlers.add(handleReconnect);
  connect();

  return () => {
    active = false;
    reconnectHandlers.delete(handleReconnect);
    detach();
  };
}

export enum OperationType {
  CREATE = 'create',
  UPDATE = 'update',
  DELETE = 'delete',
  LIST = 'list',
  GET = 'get',
  WRITE = 'write',
}

export interface FirestoreErrorInfo {
  error: string;
  operationType: OperationType;
  path: string | null;
  authInfo: {
    userId?: string | null;
    email?: string | null;
    emailVerified?: boolean | null;
    isAnonymous?: boolean | null;
    tenantId?: string | null;
    providerInfo?: {
      providerId?: string | null;
      email?: string | null;
    }[];
  };
}

export function handleFirestoreError(
  error: unknown,
  operationType: OperationType,
  path: string | null,
): never {
  const errInfo: FirestoreErrorInfo = {
    error: error instanceof Error ? error.message : String(error),
    authInfo: {
      userId: auth.currentUser?.uid,
      email: auth.currentUser?.email,
      emailVerified: auth.currentUser?.emailVerified,
      isAnonymous: auth.currentUser?.isAnonymous,
      tenantId: auth.currentUser?.tenantId,
      providerInfo:
        auth.currentUser?.providerData?.map((provider) => ({
          providerId: provider.providerId,
          email: provider.email,
        })) || [],
    },
    operationType,
    path,
  };
  console.error('Firestore Error:', JSON.stringify(errInfo));
  reportClientConnectionError({
    source: 'firestore',
    code: operationType,
    message: `${path || 'firestore'}: ${errInfo.error}`,
  });
  throw new Error(JSON.stringify(errInfo));
}

let connectionTested = false;
export async function testConnection(): Promise<void> {
  if (connectionTested) return;
  connectionTested = true;
  try {
    await getDocFromServer(doc(db, 'test', 'connection'));
  } catch (error) {
    if (error instanceof Error && error.message.includes('the client is offline')) {
      console.error('Please check your Firebase configuration.');
    }
  }
}
