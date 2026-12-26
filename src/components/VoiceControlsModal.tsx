import {
  Headphones,
  Mic,
  MicOff,
  Radio,
  RefreshCw,
  ShieldAlert,
  SlidersHorizontal,
  Volume2,
  VolumeX,
  X,
} from 'lucide-react';
import type { AudioProcessingOptions } from '../hooks/useVoiceRoomSocket';

const LION_LOGO = '/assets/aistudio/75249b58a19241f60e4f5ec4ad3b80c4_895d5d41.jpg';

export interface VoiceControlParticipant {
  userId: string;
  displayName: string;
  photoURL?: string;
  seatIndex?: number;
  muted?: boolean;
  speaking?: boolean;
}

interface VoiceControlsModalProps {
  open: boolean;
  onClose: () => void;
  currentUserId: string;
  voiceTransport: 'webrtc' | 'relay' | 'connecting';
  rtcPeerCount: number;
  micActive: boolean;
  speakerMuted: boolean;
  localVolume: number;
  outputVolume: number;
  peerVolumes: Record<string, number>;
  locallyMutedUserIds: Record<string, boolean>;
  audioProcessing: AudioProcessingOptions;
  audioDevices: MediaDeviceInfo[];
  selectedInputId: string;
  participants: VoiceControlParticipant[];
  canModerate: boolean;
  onToggleMic: () => void;
  onToggleSpeaker: () => void;
  onChangeOutputVolume: (vol: number) => void;
  onChangeUserVolume: (userId: string, vol: number) => void;
  onToggleLocalMuteUser: (userId: string) => void;
  onUpdateAudioProcessing: (partial: Partial<AudioProcessingOptions>) => void;
  onSelectInputDevice: (deviceId: string) => void;
  onRefreshDevices: () => void;
  onMuteAllSeats?: () => void;
}

export function VoiceControlsModal({
  open,
  onClose,
  currentUserId,
  voiceTransport,
  rtcPeerCount,
  micActive,
  speakerMuted,
  localVolume,
  outputVolume,
  peerVolumes,
  locallyMutedUserIds,
  audioProcessing,
  audioDevices,
  selectedInputId,
  participants,
  canModerate,
  onToggleMic,
  onToggleSpeaker,
  onChangeOutputVolume,
  onChangeUserVolume,
  onToggleLocalMuteUser,
  onUpdateAudioProcessing,
  onSelectInputDevice,
  onRefreshDevices,
  onMuteAllSeats,
}: VoiceControlsModalProps) {
  if (!open) return null;

  const otherParticipants = participants.filter(
    (p, idx, arr) =>
      p.userId &&
      p.userId !== currentUserId &&
      arr.findIndex((item) => item.userId === p.userId) === idx,
  );

  const micPercent = Math.round(Math.max(0, Math.min(1, localVolume)) * 100);
  const outputPercent = Math.round(outputVolume * 100);

  const transportBadge =
    voiceTransport === 'webrtc'
      ? {
          label: 'WebRTC P2P HD',
          className: 'bg-emerald-500/20 border-emerald-400/45 text-emerald-300',
          dot: 'bg-emerald-400 animate-pulse',
        }
      : voiceTransport === 'relay'
        ? {
            label: 'Live Audio Relay',
            className: 'bg-teal-500/20 border-teal-400/45 text-teal-300',
            dot: 'bg-teal-400 animate-pulse',
          }
        : {
            label: 'Connecting',
            className: 'bg-white/10 border-white/15 text-[#C9C3D1]',
            dot: 'bg-[#C9C3D1]',
          };

  return (
    <div
      className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-end sm:items-center justify-center p-0 sm:p-4"
      onClick={onClose}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-md max-h-[88vh] overflow-y-auto rounded-t-3xl sm:rounded-3xl bg-gradient-to-b from-[#14202C] via-[#13101E] to-[#0E0B15] border border-emerald-400/25 shadow-2xl p-4 sm:p-5 space-y-4 text-[#F7F5F0]"
      >
        {/* Header */}
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-2 min-w-0">
            <div className="w-9 h-9 rounded-2xl bg-emerald-500/20 border border-emerald-400/35 flex items-center justify-center text-emerald-300 shrink-0">
              <SlidersHorizontal className="w-4.5 h-4.5" />
            </div>
            <div className="min-w-0">
              <h3 className="text-sm font-extrabold text-white truncate">Voice Controls</h3>
              <div className="flex items-center gap-1.5 mt-0.5">
                <span
                  className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full border text-[10px] font-bold ${transportBadge.className}`}
                >
                  <span className={`w-1.5 h-1.5 rounded-full ${transportBadge.dot}`} />
                  {transportBadge.label}
                </span>
                <span className="text-[10px] text-[#9E97AD] tabular-nums">
                  {rtcPeerCount} direct P2P
                </span>
              </div>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close voice controls"
            className="w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-[#C9C3D1] cursor-pointer shrink-0"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Built-in Voice Engine Status */}
        <div
          className={`rounded-2xl border px-3 py-2 text-[11px] flex items-start gap-2 ${
            voiceTransport === 'webrtc' || voiceTransport === 'relay'
              ? 'bg-emerald-500/10 border-emerald-400/30 text-emerald-200'
              : 'bg-white/5 border-white/10 text-[#C9C3D1]'
          }`}
        >
          <Radio className="w-3.5 h-3.5 shrink-0 mt-0.5" />
          <span className="leading-snug">
            {voiceTransport === 'webrtc'
              ? 'Direct WebRTC P2P HD active with live server relay backup.'
              : voiceTransport === 'relay'
                ? 'Built-in 24kHz HD Audio Relay & automatic P2P engine active — works directly on WiFi & mobile networks.'
                : 'Connecting to built-in room voice server...'}
          </span>
        </div>

        {/* Quick Mic & Speaker + Live Mic Meter */}
        <div className="rounded-2xl bg-white/5 border border-white/10 p-3 space-y-3">
          <div className="grid grid-cols-2 gap-2">
            <button
              type="button"
              onClick={onToggleMic}
              className={`py-2.5 px-3 rounded-xl text-xs font-extrabold flex items-center justify-center gap-1.5 cursor-pointer transition-colors ${
                micActive
                  ? 'bg-emerald-500 text-white shadow-md'
                  : 'bg-[#F5B731] text-[#140E07] hover:brightness-110'
              }`}
            >
              {micActive ? <Mic className="w-4 h-4" /> : <MicOff className="w-4 h-4" />}
              {micActive ? 'Mic ON' : 'Mic OFF'}
            </button>

            <button
              type="button"
              onClick={onToggleSpeaker}
              className={`py-2.5 px-3 rounded-xl text-xs font-bold flex items-center justify-center gap-1.5 cursor-pointer transition-colors border ${
                speakerMuted
                  ? 'bg-rose-500/20 border-rose-400/40 text-rose-200'
                  : 'bg-white/10 border-white/15 text-white hover:bg-white/15'
              }`}
            >
              {speakerMuted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
              {speakerMuted ? 'Speaker Muted' : 'Speaker ON'}
            </button>
          </div>

          {/* Live Mic Level Bar */}
          <div className="space-y-1">
            <div className="flex items-center justify-between text-[10px] text-[#B9B2C6]">
              <span className="font-semibold">Live Mic Input Level</span>
              <span className="tabular-nums font-bold text-emerald-300">
                {micActive ? `${micPercent}%` : 'Muted'}
              </span>
            </div>
            <div className="h-2 rounded-full bg-black/45 overflow-hidden border border-white/5">
              <div
                className="h-full rounded-full bg-gradient-to-r from-emerald-500 via-teal-400 to-[#FDE68A] transition-all duration-75"
                style={{ width: `${micActive ? Math.max(4, micPercent) : 0}%` }}
              />
            </div>
          </div>
        </div>

        {/* Master Output Volume */}
        <div className="rounded-2xl bg-white/5 border border-white/10 p-3 space-y-2">
          <div className="flex items-center justify-between">
            <label
              htmlFor="master-output-volume"
              className="text-xs font-bold text-white flex items-center gap-1.5"
            >
              <Headphones className="w-3.5 h-3.5 text-emerald-400" />
              Master Output Volume
            </label>
            <span className="text-[11px] font-extrabold text-emerald-300 tabular-nums">
              {speakerMuted ? '0%' : `${outputPercent}%`}
            </span>
          </div>
          <input
            id="master-output-volume"
            type="range"
            min={0}
            max={150}
            step={5}
            value={speakerMuted ? 0 : outputPercent}
            onChange={(e) => {
              const nextVal = Number(e.target.value) / 100;
              if (speakerMuted && nextVal > 0) {
                onToggleSpeaker();
              }
              onChangeOutputVolume(nextVal);
            }}
            className="w-full accent-emerald-400 cursor-pointer"
          />
          <div className="flex justify-between text-[9px] text-[#8C849B] font-medium">
            <span>0%</span>
            <span>100%</span>
            <span>150% Boost</span>
          </div>
        </div>

        {/* Mic Input Device Picker */}
        <div className="rounded-2xl bg-white/5 border border-white/10 p-3 space-y-2">
          <div className="flex items-center justify-between">
            <label htmlFor="mic-device-select" className="text-xs font-bold text-white">
              Microphone Input
            </label>
            <button
              type="button"
              onClick={onRefreshDevices}
              className="text-[10px] font-bold text-emerald-300 hover:text-emerald-200 flex items-center gap-1 cursor-pointer"
            >
              <RefreshCw className="w-3 h-3" />
              Refresh
            </button>
          </div>
          <select
            id="mic-device-select"
            value={selectedInputId}
            onChange={(e) => onSelectInputDevice(e.target.value)}
            className="w-full rounded-xl bg-[#0D1119] border border-white/15 px-3 py-2 text-xs text-white focus:outline-none focus:border-emerald-400/60"
          >
            <option value="">System Default Microphone</option>
            {audioDevices.map((dev, idx) => (
              <option key={dev.deviceId || `mic_${idx}`} value={dev.deviceId}>
                {dev.label || `Microphone ${idx + 1}`}
              </option>
            ))}
          </select>
        </div>

        {/* Real Audio Processing Toggles */}
        <div className="rounded-2xl bg-white/5 border border-white/10 p-3 space-y-2.5">
          <p className="text-xs font-bold text-white">Audio Processing</p>

          {(
            [
              {
                key: 'noiseSuppression',
                title: 'Noise Suppression',
                desc: 'Reduces fan, wind & background noise',
              },
              {
                key: 'echoCancellation',
                title: 'Echo Cancellation',
                desc: 'Prevents speaker feedback & echo',
              },
              {
                key: 'autoGainControl',
                title: 'Auto Gain Control',
                desc: 'Balances soft and loud speech automatically',
              },
            ] as const
          ).map((item) => {
            const active = audioProcessing[item.key];
            return (
              <div key={item.key} className="flex items-center justify-between gap-3">
                <div className="min-w-0">
                  <p className="text-[11px] font-bold text-[#F7F5F0]">{item.title}</p>
                  <p className="text-[10px] text-[#9E97AD]">{item.desc}</p>
                </div>
                <button
                  type="button"
                  role="switch"
                  aria-checked={active}
                  onClick={() => onUpdateAudioProcessing({ [item.key]: !active })}
                  className={`relative w-10 h-5.5 rounded-full transition-colors cursor-pointer shrink-0 ${
                    active ? 'bg-emerald-500' : 'bg-white/15'
                  }`}
                >
                  <span
                    className={`absolute top-0.5 w-4.5 h-4.5 rounded-full bg-white shadow transition-transform ${
                      active ? 'translate-x-5' : 'translate-x-0.5'
                    }`}
                  />
                </button>
              </div>
            );
          })}
        </div>

        {/* Per-User Volume & Local Mute */}
        <div className="rounded-2xl bg-white/5 border border-white/10 p-3 space-y-2.5">
          <div className="flex items-center justify-between">
            <p className="text-xs font-bold text-white">
              Speakers &amp; Volume ({otherParticipants.length})
            </p>
            <span className="text-[10px] text-[#9E97AD]">Only affects your ears</span>
          </div>

          {otherParticipants.length === 0 ? (
            <p className="text-[11px] text-[#9E97AD] text-center py-2">
              No other players on voice right now.
            </p>
          ) : (
            <div className="space-y-2.5 max-h-48 overflow-y-auto pr-1">
              {otherParticipants.map((p) => {
                const isLocalMuted = Boolean(locallyMutedUserIds[p.userId]);
                const volPercent = Math.round((peerVolumes[p.userId] ?? 1) * 100);
                return (
                  <div
                    key={p.userId}
                    className="rounded-xl bg-black/30 border border-white/8 p-2.5 space-y-1.5"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <div className="flex items-center gap-2 min-w-0">
                        <div className="relative shrink-0">
                          <img
                            src={p.photoURL || LION_LOGO}
                            alt={p.displayName}
                            referrerPolicy="no-referrer"
                            className="w-7 h-7 rounded-full object-cover"
                          />
                          {p.speaking && !p.muted && (
                            <span className="absolute -bottom-0.5 -right-0.5 w-2.5 h-2.5 rounded-full bg-emerald-400 border border-[#0E0B15]" />
                          )}
                        </div>
                        <div className="min-w-0">
                          <p className="text-[11px] font-bold text-white truncate">
                            {p.displayName}
                          </p>
                          <p className="text-[9px] text-[#9E97AD]">
                            {p.seatIndex !== undefined ? `Seat ${p.seatIndex + 1}` : 'Connected'}
                            {p.muted ? ' · Mic muted' : p.speaking ? ' · Speaking' : ''}
                          </p>
                        </div>
                      </div>

                      <div className="flex items-center gap-1.5 shrink-0">
                        <span className="text-[10px] font-bold text-emerald-300 tabular-nums w-8 text-right">
                          {isLocalMuted ? '0%' : `${volPercent}%`}
                        </span>
                        <button
                          type="button"
                          onClick={() => onToggleLocalMuteUser(p.userId)}
                          title={isLocalMuted ? 'Unmute for me' : 'Mute for me'}
                          className={`w-7 h-7 rounded-lg flex items-center justify-center cursor-pointer ${
                            isLocalMuted
                              ? 'bg-rose-500/25 text-rose-300 border border-rose-400/35'
                              : 'bg-white/10 text-white hover:bg-white/20'
                          }`}
                        >
                          {isLocalMuted ? (
                            <VolumeX className="w-3.5 h-3.5" />
                          ) : (
                            <Volume2 className="w-3.5 h-3.5" />
                          )}
                        </button>
                      </div>
                    </div>

                    <input
                      type="range"
                      min={0}
                      max={150}
                      step={5}
                      value={isLocalMuted ? 0 : volPercent}
                      onChange={(e) => {
                        const next = Number(e.target.value) / 100;
                        if (isLocalMuted && next > 0) {
                          onToggleLocalMuteUser(p.userId);
                        }
                        onChangeUserVolume(p.userId, next);
                      }}
                      className="w-full accent-emerald-400 cursor-pointer h-1.5"
                    />
                  </div>
                );
              })}
            </div>
          )}
        </div>

        {/* Host / Admin Moderation Action */}
        {canModerate && onMuteAllSeats && (
          <div className="rounded-2xl bg-rose-500/10 border border-rose-400/30 p-3 flex items-center justify-between gap-3">
            <div className="min-w-0">
              <p className="text-xs font-extrabold text-rose-200 flex items-center gap-1.5">
                <ShieldAlert className="w-3.5 h-3.5" />
                Host / Admin Control
              </p>
              <p className="text-[10px] text-rose-200/75">
                Immediately mutes all other mic seats in this room.
              </p>
            </div>
            <button
              type="button"
              onClick={onMuteAllSeats}
              className="px-3 py-2 rounded-xl bg-rose-500 hover:bg-rose-600 text-white text-[11px] font-extrabold shrink-0 cursor-pointer"
            >
              Mute All
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
