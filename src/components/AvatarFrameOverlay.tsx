import { useId, useState, type CSSProperties } from 'react';
import { getAvatarFrameConfig } from '../lib/shopCatalog';

interface AvatarFrameOverlayProps {
  frameId?: string | null;
  variant?: 'default' | 'compact' | 'preview';
  className?: string;
}

/**
 * Returns an inline transform style to inset the circular avatar photo
 * cleanly inside thick ornate frames so faces stay uncovered and outer
 * frame diameters stay harmonious across seats and profile headers.
 */
export function getFrameAvatarInsetStyle(frameId?: string | null): CSSProperties | undefined {
  const cfg = getAvatarFrameConfig(frameId);
  if (!cfg) return undefined;
  return {
    transform: `scale(${cfg.avatarScale})`,
  };
}

const SPARKLE_SPOTS: Array<{
  top: string;
  left: string;
  size: number;
  delay: string;
  dur: string;
  accent?: boolean;
}> = [
  { top: '12%', left: '14%', size: 11, delay: '0s', dur: '2.2s' },
  { top: '16%', left: '84%', size: 10, delay: '0.6s', dur: '2.5s', accent: true },
  { top: '54%', left: '6%', size: 9, delay: '1.15s', dur: '2.1s', accent: true },
  { top: '50%', left: '94%', size: 9, delay: '1.65s', dur: '2.4s' },
  { top: '87%', left: '50%', size: 12, delay: '0.35s', dur: '1.9s' },
];

const EMBER_SPOTS: Array<{
  bottom: string;
  left: string;
  size: number;
  driftX: string;
  delay: string;
  dur: string;
}> = [
  { bottom: '18%', left: '18%', size: 4, driftX: '-6px', delay: '0s', dur: '2.5s' },
  { bottom: '22%', left: '82%', size: 3.5, driftX: '7px', delay: '0.8s', dur: '2.3s' },
  { bottom: '12%', left: '34%', size: 3, driftX: '-4px', delay: '1.4s', dur: '2.7s' },
  { bottom: '12%', left: '66%', size: 3, driftX: '5px', delay: '1.9s', dur: '2.4s' },
];

/**
 * Renders an ornate 3D-animated transparent PNG avatar frame overlay centered
 * around a circular avatar slot with rotating elemental aura, silhouette-masked
 * metallic sheen sweep, twinkling diamond flares, and embossed crest nameplate
 * (for Lio King Frame).
 */
export function AvatarFrameOverlay({
  frameId,
  variant = 'default',
  className = '',
}: AvatarFrameOverlayProps) {
  const [failedUrl, setFailedUrl] = useState<string | null>(null);
  const uid = useId().replace(/:/g, '');
  const cfg = getAvatarFrameConfig(frameId);

  if (!cfg || failedUrl === cfg.imageUrl) {
    return null;
  }

  const isCompact = variant === 'compact';
  const isSmooth = cfg.animationStyle === 'smooth';
  const hasWings = Boolean(cfg.bodyImageUrl && cfg.leftWingUrl && cfg.rightWingUrl);
  const scale =
    isCompact
      ? cfg.compactFrameScale
      : variant === 'preview'
        ? cfg.frameScale * 0.98
        : cfg.frameScale;
  const offsetX = cfg.offsetX ?? 0;
  const offsetY = cfg.offsetY ?? 0;

  const mainImageUrl = cfg.bodyImageUrl || cfg.imageUrl;

  const maskStyle: CSSProperties = {
    WebkitMaskImage: `url(${mainImageUrl})`,
    maskImage: `url(${mainImageUrl})`,
    WebkitMaskSize: 'contain',
    maskSize: 'contain',
    WebkitMaskPosition: 'center',
    maskPosition: 'center',
    WebkitMaskRepeat: 'no-repeat',
    maskRepeat: 'no-repeat',
  };

  const goldGradId = `lio-gold-${uid}`;
  const goldStrokeId = `lio-stroke-${uid}`;
  const sheenClipId = `lio-clip-${uid}`;
  const sheenGradId = `lio-sheen-${uid}`;

  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none select-none absolute inset-0 z-20 flex items-center justify-center ${className}`}
      style={{
        transform: `translate(${offsetX}%, ${offsetY}%) scale(${scale})`,
        transformStyle: 'preserve-3d',
      }}
    >
      {/* Rotating Elemental Energy Halo behind the bezel */}
      <div
        className={`${
          isSmooth ? 'animate-frame-smooth-aura opacity-55' : 'animate-frame-3d-aura opacity-70'
        } absolute rounded-full blur-[5px]`}
        style={{
          inset: '14%',
          background: cfg.auraGradient,
          WebkitMaskImage:
            'radial-gradient(circle, transparent 52%, black 60%, black 72%, transparent 80%)',
          maskImage:
            'radial-gradient(circle, transparent 52%, black 60%, black 72%, transparent 80%)',
        }}
      />

      {/* 3D Perspective Floating / Gliding Frame Group */}
      <div
        className={`relative w-full h-full ${
          hasWings
            ? 'animate-frame-winged-glide'
            : isSmooth
              ? 'animate-frame-smooth-tilt'
              : isCompact
                ? 'animate-frame-3d-tilt-compact'
                : 'animate-frame-3d-tilt'
        }`}
        style={
          {
            '--frame-glow': cfg.glowColor,
          } as CSSProperties
        }
      >
        {/* Articulated Flapping & Fluttering Left / Right Golden Wings (behind shoulder armor) */}
        {hasWings && cfg.leftWingUrl && cfg.rightWingUrl && (
          <>
            <img
              src={cfg.leftWingUrl}
              alt=""
              draggable={false}
              referrerPolicy="no-referrer"
              className="animate-frame-wing-left animate-frame-3d-glow absolute inset-0 w-full h-full object-contain"
              style={{
                transformOrigin: cfg.leftWingOrigin || '21% 31%',
              }}
            />
            <img
              src={cfg.rightWingUrl}
              alt=""
              draggable={false}
              referrerPolicy="no-referrer"
              className="animate-frame-wing-right animate-frame-3d-glow absolute inset-0 w-full h-full object-contain"
              style={{
                transformOrigin: cfg.rightWingOrigin || '79% 31%',
              }}
            />
          </>
        )}

        {/* Crisp Ornate Frame Body PNG with breathing glow */}
        <img
          src={mainImageUrl}
          alt=""
          draggable={false}
          referrerPolicy="no-referrer"
          onError={() => setFailedUrl(cfg.imageUrl)}
          className={`${
            isSmooth ? 'animate-frame-smooth-glow' : 'animate-frame-3d-glow'
          } relative w-full h-full object-contain`}
        />

        {/* Silhouette-Masked Diagonal Specular Sheen Sweep */}
        <div
          className="absolute inset-0 overflow-hidden"
          style={maskStyle}
        >
          <div
            className={`${
              isSmooth ? 'animate-frame-smooth-sheen' : 'animate-frame-3d-sheen'
            } absolute -inset-[25%]`}
            style={{
              background: isSmooth
                ? 'linear-gradient(105deg, transparent 38%, rgba(255,255,255,0.14) 46%, rgba(255,251,235,0.68) 50%, rgba(255,255,255,0.14) 54%, transparent 62%)'
                : 'linear-gradient(105deg, transparent 36%, rgba(255,255,255,0.22) 45%, rgba(255,251,235,0.92) 50%, rgba(255,255,255,0.22) 55%, transparent 64%)',
              mixBlendMode: 'screen',
            }}
          />
        </div>

        {/* Sculpted 3D Metallic Crest Nameplate (e.g., "LIO KING") */}
        {cfg.crestText && (
          <svg
            viewBox="0 0 512 512"
            className="absolute inset-0 w-full h-full overflow-visible"
            style={{
              filter: 'drop-shadow(0 2px 3px rgba(0,0,0,0.85)) drop-shadow(0 0 6px rgba(251,191,36,0.65))',
            }}
          >
            <defs>
              <linearGradient id={goldGradId} x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#FFFBEB" />
                <stop offset="28%" stopColor="#FDE047" />
                <stop offset="56%" stopColor="#F59E0B" />
                <stop offset="82%" stopColor="#EA580C" />
                <stop offset="100%" stopColor="#7C2D12" />
              </linearGradient>
              <linearGradient id={goldStrokeId} x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#451A03" />
                <stop offset="100%" stopColor="#1C0903" />
              </linearGradient>
              <linearGradient id={sheenGradId} x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0" />
                <stop offset="48%" stopColor="#FFFFFF" stopOpacity="0.95" />
                <stop offset="56%" stopColor="#FEF08A" stopOpacity="0.85" />
                <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0" />
              </linearGradient>
              <clipPath id={sheenClipId}>
                <text
                  x="256"
                  y="104"
                  textAnchor="middle"
                  textLength="178"
                  lengthAdjust="spacingAndGlyphs"
                  fontSize="37"
                  fontWeight="900"
                  fontFamily="Bricolage Grotesque, Plus Jakarta Sans, sans-serif"
                  letterSpacing="2"
                >
                  {cfg.crestText}
                </text>
              </clipPath>
            </defs>

            {/* Dark beveled 3D extrusion shadow */}
            <text
              x="256"
              y="107"
              textAnchor="middle"
              textLength="178"
              lengthAdjust="spacingAndGlyphs"
              fontSize="37"
              fontWeight="900"
              fontFamily="Bricolage Grotesque, Plus Jakarta Sans, sans-serif"
              letterSpacing="2"
              fill="#2B0903"
              stroke="#2B0903"
              strokeWidth="6"
              strokeLinejoin="round"
            >
              {cfg.crestText}
            </text>

            {/* Main sculpted metallic gold fill */}
            <text
              x="256"
              y="104"
              textAnchor="middle"
              textLength="178"
              lengthAdjust="spacingAndGlyphs"
              fontSize="37"
              fontWeight="900"
              fontFamily="Bricolage Grotesque, Plus Jakarta Sans, sans-serif"
              letterSpacing="2"
              fill={`url(#${goldGradId})`}
              stroke={`url(#${goldStrokeId})`}
              strokeWidth="2.5"
              paintOrder="stroke fill"
              strokeLinejoin="round"
            >
              {cfg.crestText}
            </text>

            {/* Animated traveling glint across the LIO KING letters */}
            <g clipPath={`url(#${sheenClipId})`}>
              <rect
                x="130"
                y="64"
                width="74"
                height="56"
                fill={`url(#${sheenGradId})`}
                className="animate-frame-3d-sheen"
              />
            </g>
          </svg>
        )}

        {/* Twinkling 4-Point Diamond Star Flares */}
        {SPARKLE_SPOTS.slice(0, isSmooth ? 2 : isCompact ? 3 : 5).map((s, idx) => {
          const color = s.accent ? cfg.accentSparkle : cfg.sparkleColor;
          const sz = isSmooth ? 8 : isCompact ? Math.max(7, s.size - 2) : s.size;
          return (
            <svg
              key={idx}
              viewBox="0 0 24 24"
              className="animate-frame-3d-sparkle absolute"
              style={{
                top: s.top,
                left: s.left,
                width: sz,
                height: sz,
                marginLeft: -sz / 2,
                marginTop: -sz / 2,
                animationDelay: s.delay,
                animationDuration: isSmooth ? '3.4s' : s.dur,
                opacity: isSmooth ? 0.72 : undefined,
                filter: `drop-shadow(0 0 4px ${color})`,
              }}
            >
              <path
                d="M12 1 L14.6 9.4 L23 12 L14.6 14.6 L12 23 L9.4 14.6 L1 12 L9.4 9.4 Z"
                fill={color}
              />
            </svg>
          );
        })}

        {/* Floating Golden / Elemental Energy Orbs (full / preview mode for bold royal frames) */}
        {!isCompact &&
          !isSmooth &&
          EMBER_SPOTS.map((e, idx) => (
            <span
              key={idx}
              className="animate-frame-3d-ember absolute rounded-full"
              style={
                {
                  bottom: e.bottom,
                  left: e.left,
                  width: e.size,
                  height: e.size,
                  background: idx % 2 === 0 ? cfg.sparkleColor : cfg.accentSparkle,
                  boxShadow: `0 0 6px ${cfg.accentSparkle}, 0 0 10px ${cfg.glowColor}`,
                  animationDelay: e.delay,
                  animationDuration: e.dur,
                  '--ember-x': e.driftX,
                } as CSSProperties
              }
            />
          ))}
      </div>
    </div>
  );
}
