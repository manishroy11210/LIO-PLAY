import { buildDailyVipGrowthRollover } from './dateKeys';

export type ShopCategory = 'relationship' | 'decorations' | 'voiceroom' | 'items' | 'family_item';
export type RelationshipSubSection = 'ring' | 'bff';
export type DecorationSubSection = 'frame' | 'chat_bubble' | 'profile_effect';
export type VoiceRoomSubSection = 'entry_effect' | 'room_bubble' | 'room_themes';
export type ItemsSubSection = 'red_packet' | 'visitor_card';

export interface ShopItem {
  id: string;
  name: string;
  subtitle: string;
  category: ShopCategory;
  section?:
    | RelationshipSubSection
    | DecorationSubSection
    | VoiceRoomSubSection
    | ItemsSubSection;
  price: number;
  accentFrom: string;
  accentTo: string;
  iconKey:
    | 'ring_crystal'
    | 'ring_flower'
    | 'ring_swan'
    | 'ring_butterfly'
    | 'ring_platinum'
    | 'ring_diamond'
    | 'ring_unicorn'
    | 'ring_heart'
    | 'frame_emerald'
    | 'frame_gold'
    | 'frame_rose'
    | 'frame_star'
    | 'frame_crown'
    | 'frame_flame'
    | 'fx_wave_gold'
    | 'fx_wave_teal'
    | 'fx_spotlight'
    | 'fx_entrance'
    | 'item_logbook'
    | 'item_charm_15'
    | 'item_charm_20'
    | 'item_growth'
    | 'item_fancy_id';
  tag?: string;
  frameImage?: string;
}

export interface AvatarFrameConfig {
  id: string;
  imageUrl: string;
  /** Scale applied to the circular photo inside the frame slot so the face fits cleanly inside the inner bezel while keeping outer frame width balanced across seats */
  avatarScale: number;
  /** Scale applied to the frame PNG overlay relative to the slot box (profile / modal / shop preview) */
  frameScale: number;
  /** Slightly tighter frame scale for compact lists & voice room seats so adjacent items never collide */
  compactFrameScale: number;
  /** Vertical & horizontal offset % to dead-center asymmetrical bezels around the avatar */
  offsetY?: number;
  offsetX?: number;
  /** Glow shadow CSS color for dark backdrops */
  glowColor: string;
  /** Rotating 3D conic aura gradient behind the ornate bezel */
  auraGradient: string;
  /** Primary & secondary diamond flare colors */
  sparkleColor: string;
  accentSparkle: string;
  /** Optional embossed 3D crest nameplate rendered inside the top plaque */
  crestText?: string;
  /** 'smooth' uses calm gentle shimmer/glow; 'royal3d' uses bold 3D tilt + floating orbs */
  animationStyle?: 'royal3d' | 'smooth';
  /** Separate body & flapping wing layers for articulated 3D wing beats */
  bodyImageUrl?: string;
  leftWingUrl?: string;
  rightWingUrl?: string;
  leftWingOrigin?: string;
  rightWingOrigin?: string;
}

export const AVATAR_FRAME_CONFIGS: Record<string, AvatarFrameConfig> = {
  frame_weplay_emerald: {
    id: 'frame_weplay_emerald',
    imageUrl: '/assets/frames/weplay-emerald.png',
    avatarScale: 0.78,
    frameScale: 1.56,
    compactFrameScale: 1.51,
    offsetX: 0,
    offsetY: 0,
    glowColor: 'rgba(16,185,129,0.58)',
    auraGradient:
      'conic-gradient(from 0deg, #10b981 0deg, #fde047 90deg, #059669 180deg, #f59e0b 270deg, #10b981 360deg)',
    sparkleColor: '#ECFDF5',
    accentSparkle: '#FDE047',
    animationStyle: 'smooth',
  },
  frame_wolf_lion: {
    id: 'frame_wolf_lion',
    imageUrl: '/assets/frames/wolf-lion.png',
    avatarScale: 0.8,
    frameScale: 1.66,
    compactFrameScale: 1.6,
    offsetX: 1.8,
    offsetY: -0.3,
    glowColor: 'rgba(16,185,129,0.62)',
    auraGradient:
      'conic-gradient(from 0deg, #34d399 0deg, #facc15 85deg, #047857 180deg, #fde047 270deg, #34d399 360deg)',
    sparkleColor: '#A7F3D0',
    accentSparkle: '#FDE047',
    animationStyle: 'smooth',
  },
  frame_lion_sunrise: {
    id: 'frame_lion_sunrise',
    imageUrl: '/assets/frames/lion-sunrise.png',
    avatarScale: 0.79,
    frameScale: 1.56,
    compactFrameScale: 1.51,
    offsetX: 0.2,
    offsetY: -0.2,
    glowColor: 'rgba(245,158,11,0.6)',
    auraGradient:
      'conic-gradient(from 0deg, #fde047 0deg, #f97316 95deg, #fbbf24 185deg, #b45309 275deg, #fde047 360deg)',
    sparkleColor: '#FFFBEB',
    accentSparkle: '#FB923C',
    animationStyle: 'smooth',
  },
  frame_lio_king: {
    id: 'frame_lio_king',
    imageUrl: '/assets/frames/lio-king.png',
    bodyImageUrl: '/assets/frames/lio-king-body.png',
    leftWingUrl: '/assets/frames/lio-king-wing-left.png',
    rightWingUrl: '/assets/frames/lio-king-wing-right.png',
    leftWingOrigin: '21% 31%',
    rightWingOrigin: '79% 31%',
    avatarScale: 0.8,
    frameScale: 1.64,
    compactFrameScale: 1.58,
    offsetY: 0,
    glowColor: 'rgba(251,146,60,0.68)',
    auraGradient:
      'conic-gradient(from 0deg, #facc15 0deg, #f97316 65deg, #2563eb 130deg, #38bdf8 180deg, #dc2626 245deg, #fde047 315deg, #facc15 360deg)',
    sparkleColor: '#FFFBEB',
    accentSparkle: '#38BDF8',
    crestText: 'LIO KING',
  },
  frame_royal_crown: {
    id: 'frame_royal_crown',
    imageUrl: '/assets/frames/royal-crown.png',
    avatarScale: 0.78,
    frameScale: 1.9,
    compactFrameScale: 1.84,
    offsetY: 0,
    glowColor: 'rgba(245,183,49,0.58)',
    auraGradient:
      'conic-gradient(from 0deg, #fde047 0deg, #f59e0b 90deg, #fffbeb 180deg, #b45309 270deg, #fde047 360deg)',
    sparkleColor: '#FEF9C3',
    accentSparkle: '#F59E0B',
  },
  frame_phoenix_ember: {
    id: 'frame_phoenix_ember',
    imageUrl: '/assets/frames/phoenix-ember.png',
    avatarScale: 0.76,
    frameScale: 1.7,
    compactFrameScale: 1.65,
    offsetY: 0,
    glowColor: 'rgba(249,115,22,0.62)',
    auraGradient:
      'conic-gradient(from 0deg, #fb923c 0deg, #ef4444 90deg, #fde047 180deg, #dc2626 270deg, #fb923c 360deg)',
    sparkleColor: '#FEF08A',
    accentSparkle: '#FB7185',
  },
  frame_celestial_lotus: {
    id: 'frame_celestial_lotus',
    imageUrl: '/assets/frames/celestial-lotus.png',
    avatarScale: 0.9,
    frameScale: 1.58,
    compactFrameScale: 1.54,
    offsetY: 0,
    glowColor: 'rgba(244,114,182,0.56)',
    auraGradient:
      'conic-gradient(from 0deg, #f9a8d4 0deg, #ec4899 95deg, #fff1f2 185deg, #a855f7 275deg, #f9a8d4 360deg)',
    sparkleColor: '#FFF1F2',
    accentSparkle: '#F472B6',
  },
  frame_frost_dragon: {
    id: 'frame_frost_dragon',
    imageUrl: '/assets/frames/frost-dragon.png',
    avatarScale: 0.87,
    frameScale: 1.55,
    compactFrameScale: 1.5,
    offsetY: 0,
    glowColor: 'rgba(56,189,248,0.62)',
    auraGradient:
      'conic-gradient(from 0deg, #7dd3fc 0deg, #0284c7 90deg, #f0f9ff 180deg, #2563eb 270deg, #7dd3fc 360deg)',
    sparkleColor: '#F0F9FF',
    accentSparkle: '#38BDF8',
  },
  frame_emerald_jade: {
    id: 'frame_emerald_jade',
    imageUrl: '/assets/frames/emerald-jade.png',
    avatarScale: 0.79,
    frameScale: 1.69,
    compactFrameScale: 1.63,
    offsetY: 0,
    glowColor: 'rgba(16,185,129,0.56)',
    auraGradient:
      'conic-gradient(from 0deg, #34d399 0deg, #059669 90deg, #fde68a 180deg, #10b981 270deg, #34d399 360deg)',
    sparkleColor: '#ECFDF5',
    accentSparkle: '#FDE047',
  },
  frame_nebula_aurora: {
    id: 'frame_nebula_aurora',
    imageUrl: '/assets/frames/nebula-aurora.png',
    avatarScale: 0.95,
    frameScale: 1.5,
    compactFrameScale: 1.46,
    offsetY: 0,
    glowColor: 'rgba(168,85,247,0.6)',
    auraGradient:
      'conic-gradient(from 0deg, #c084fc 0deg, #38bdf8 100deg, #f472b6 200deg, #7c3aed 290deg, #c084fc 360deg)',
    sparkleColor: '#F5F3FF',
    accentSparkle: '#38BDF8',
  },
};

export function getAvatarFrameConfig(frameId?: string | null): AvatarFrameConfig | null {
  if (!frameId) return null;
  return AVATAR_FRAME_CONFIGS[frameId] ?? null;
}

export function getFrameImageUrl(frameId?: string | null): string | null {
  return getAvatarFrameConfig(frameId)?.imageUrl ?? null;
}

export const SHOP_ITEMS: ShopItem[] = [
  {
    id: 'frame_weplay_emerald',
    name: 'Emerald Sovereign',
    subtitle: 'Green & gold live shimmer',
    category: 'decorations',
    section: 'frame',
    price: 3800,
    accentFrom: '#064E3B',
    accentTo: '#34D399',
    iconKey: 'frame_emerald',
    tag: 'New',
    frameImage: '/assets/frames/weplay-emerald.png',
  },
  {
    id: 'frame_wolf_lion',
    name: 'Wolf & Lion Apex',
    subtitle: 'Anime e-sports emerald crest',
    category: 'decorations',
    section: 'frame',
    price: 4200,
    accentFrom: '#065F46',
    accentTo: '#FACC15',
    iconKey: 'frame_star',
    tag: 'E-Sports',
    frameImage: '/assets/frames/wolf-lion.png',
  },
  {
    id: 'frame_lion_sunrise',
    name: 'Lion King Sunrise',
    subtitle: 'Golden mane amber glow',
    category: 'decorations',
    section: 'frame',
    price: 4600,
    accentFrom: '#92400E',
    accentTo: '#FBBF24',
    iconKey: 'frame_crown',
    tag: 'Royal',
    frameImage: '/assets/frames/lion-sunrise.png',
  },
  {
    id: 'frame_lio_king',
    name: 'Lio King Frame',
    subtitle: '3D animated winged crest',
    category: 'decorations',
    section: 'frame',
    price: 5000,
    accentFrom: '#1D4ED8',
    accentTo: '#F59E0B',
    iconKey: 'frame_crown',
    tag: '3D King',
    frameImage: '/assets/frames/lio-king.png',
  },
  {
    id: 'frame_royal_crown',
    name: 'Royal Crown',
    subtitle: '24K gold baroque frame',
    category: 'decorations',
    section: 'frame',
    price: 3500,
    accentFrom: '#B45309',
    accentTo: '#FDE047',
    iconKey: 'frame_crown',
    tag: 'Royal',
    frameImage: '/assets/frames/royal-crown.png',
  },
  {
    id: 'frame_phoenix_ember',
    name: 'Phoenix Ember',
    subtitle: 'Blazing wing crest',
    category: 'decorations',
    section: 'frame',
    price: 4000,
    accentFrom: '#991B1B',
    accentTo: '#FB923C',
    iconKey: 'frame_flame',
    tag: 'Popular',
    frameImage: '/assets/frames/phoenix-ember.png',
  },
  {
    id: 'frame_frost_dragon',
    name: 'Frost Dragon',
    subtitle: 'Ice crystal guardian',
    category: 'decorations',
    section: 'frame',
    price: 4500,
    accentFrom: '#0369A1',
    accentTo: '#7DD3FC',
    iconKey: 'frame_star',
    tag: 'Limited',
    frameImage: '/assets/frames/frost-dragon.png',
  },
  {
    id: 'frame_emerald_jade',
    name: 'Emerald Jade',
    subtitle: 'Imperial gold filigree',
    category: 'decorations',
    section: 'frame',
    price: 3200,
    accentFrom: '#065F46',
    accentTo: '#34D399',
    iconKey: 'frame_emerald',
    tag: 'Classic',
    frameImage: '/assets/frames/emerald-jade.png',
  },
  {
    id: 'frame_celestial_lotus',
    name: 'Celestial Lotus',
    subtitle: 'Rose gold pearl bloom',
    category: 'decorations',
    section: 'frame',
    price: 2800,
    accentFrom: '#9D174D',
    accentTo: '#F9A8D4',
    iconKey: 'frame_rose',
    tag: 'New',
    frameImage: '/assets/frames/celestial-lotus.png',
  },
  {
    id: 'frame_nebula_aurora',
    name: 'Starlight Aurora',
    subtitle: 'Crescent galaxy ring',
    category: 'decorations',
    section: 'frame',
    price: 2200,
    accentFrom: '#5B21B6',
    accentTo: '#38BDF8',
    iconKey: 'frame_gold',
    tag: 'New',
    frameImage: '/assets/frames/nebula-aurora.png',
  },
];

export interface VipPlan {
  id: string;
  label: string;
  durationDays: number;
  priceInr: number;
  originalInr?: number;
  badge?: string;
  growthBonus: number;
  monthlyCoins: number;
}

export const VIP_PLANS: VipPlan[] = [
  {
    id: 'vip_monthly_sub',
    label: 'Monthly Sub',
    durationDays: 30,
    priceInr: 599,
    originalInr: 799,
    badge: '25% OFF',
    growthBonus: 0,
    monthlyCoins: 900,
  },
  {
    id: 'vip_1m',
    label: '1-Month VIP',
    durationDays: 30,
    priceInr: 799,
    growthBonus: 100,
    monthlyCoins: 1000,
  },
  {
    id: 'vip_3m',
    label: '3-Month VIP',
    durationDays: 90,
    priceInr: 2199,
    originalInr: 2397,
    badge: 'Popular',
    growthBonus: 300,
    monthlyCoins: 1200,
  },
  {
    id: 'vip_12m',
    label: '12-Month VIP',
    durationDays: 365,
    priceInr: 8999,
    originalInr: 9588,
    badge: 'Best Value',
    growthBonus: 380,
    monthlyCoins: 1800,
  },
];

export const VIP_COINS_PER_GROWTH_BATCH = 1000;
export const VIP_GROWTH_PER_BATCH = 2;

export const VIP_COIN_THRESHOLDS = [
  0,
  200_000,
  500_000,
  1_000_000,
  2_000_000,
  50_000_000,
  100_000_000,
  200_000_000,
  500_000_000,
  1_000_000_000,
  2_000_000_000,
  5_000_000_000,
] as const;

export const VIP_LEVEL_THRESHOLDS = [
  0, 400, 1000, 2000, 4000, 100000, 200000, 400000, 1000000, 2000000, 4000000, 10000000,
] as const;

export function getVipLevel(growth: number): number {
  let level = 1;
  for (let i = 0; i < VIP_LEVEL_THRESHOLDS.length; i++) {
    if (growth >= VIP_LEVEL_THRESHOLDS[i]) level = i + 1;
  }
  return Math.min(12, level);
}

/**
 * Returns the user's authoritative VIP level (0 if inactive).
 * Respects admin-assigned vipLevel overrides (both higher and lower than growth threshold)
 * while falling back to growth-based calculation when no explicit vipLevel is stored.
 */
export function getEffectiveVipLevel(extras: {
  vipActive?: boolean;
  vipLevel?: number;
  vipGrowth?: number;
}): number {
  if (!extras.vipActive) return 0;
  if (
    typeof extras.vipLevel === 'number' &&
    Number.isFinite(extras.vipLevel) &&
    extras.vipLevel >= 1
  ) {
    return Math.max(1, Math.min(12, Math.floor(extras.vipLevel)));
  }
  return getVipLevel(Math.max(0, Number(extras.vipGrowth || 0)));
}

export function getVipProgressInfo(growth: number): {
  level: number;
  currentMin: number;
  nextMin: number;
  pct: number;
  isMax: boolean;
} {
  const safe = Math.max(0, Math.floor(growth || 0));
  const level = getVipLevel(safe);
  const currentMin = VIP_LEVEL_THRESHOLDS[level - 1] ?? 0;
  const isMax = level >= 12;
  const nextMin = isMax ? currentMin : (VIP_LEVEL_THRESHOLDS[level] ?? currentMin + 5000);
  const span = Math.max(1, nextMin - currentMin);
  const pct = isMax ? 100 : Math.min(100, Math.max(0, Math.round(((safe - currentMin) / span) * 100)));
  return { level, currentMin, nextMin, pct, isMax };
}

/**
 * Exact VIP Growth rule: 1,000 Lio Coin spent = +2 VIP Growth Points.
 * Tracks remainder coins so smaller gifts add up cleanly to the next +2 pts.
 */
export function calculateVipGrowthFromSpend(
  coinsSpent: number,
  currentRemainder = 0,
): { growthEarned: number; nextRemainder: number; batches: number } {
  const safeSpent = Math.max(0, Math.floor(coinsSpent || 0));
  const safeRem = Math.max(0, Math.floor(currentRemainder || 0));
  const total = safeSpent + safeRem;
  const batches = Math.floor(total / VIP_COINS_PER_GROWTH_BATCH);
  return {
    growthEarned: batches * VIP_GROWTH_PER_BATCH,
    nextRemainder: total % VIP_COINS_PER_GROWTH_BATCH,
    batches,
  };
}

export interface VipRelegationRow {
  level: number;
  label: string;
  period: string;
  target: string;
  deduct: string;
}

export const VIP_RELEGATION_TABLE: VipRelegationRow[] = [
  { level: 1, label: 'VIP1', period: '\\', target: '\\', deduct: '\\' },
  { level: 2, label: 'VIP2', period: '30 Days', target: '30', deduct: '1,000' },
  { level: 3, label: 'VIP3', period: '30 Days', target: '100', deduct: '4,000' },
  { level: 4, label: 'VIP4', period: '45 Days', target: '500', deduct: '20,000' },
  { level: 5, label: 'VIP5', period: '60 Days', target: '1,000', deduct: '35,000' },
  { level: 6, label: 'VIP6', period: '60 Days', target: '3,000', deduct: '80,000' },
  { level: 7, label: 'VIP7', period: '75 Days', target: '6,000', deduct: '160,000' },
  { level: 8, label: 'VIP8', period: '75 Days', target: '10,000', deduct: '300,000' },
  { level: 9, label: 'VIP9', period: '90 Days', target: '18,000', deduct: '480,000' },
  { level: 10, label: 'VIP10', period: '90 Days', target: '30,000', deduct: '920,000' },
  { level: 11, label: 'VIP11', period: '105 Days', target: '100,000', deduct: '2,800,000' },
  { level: 12, label: 'VIP12', period: '120 days', target: '120,000', deduct: '3,200,000' },
];

export function getFrameRingClass(frameId: string | null): string {
  switch (frameId) {
    case 'frame_weplay_emerald':
      return 'ring-2 ring-[#34D399]/85 shadow-[0_0_18px_rgba(16,185,129,0.55)]';
    case 'frame_wolf_lion':
      return 'ring-2 ring-[#4ADE80]/85 shadow-[0_0_18px_rgba(34,197,94,0.55)]';
    case 'frame_lion_sunrise':
      return 'ring-2 ring-[#FBBF24]/90 shadow-[0_0_18px_rgba(245,158,11,0.58)]';
    case 'frame_lio_king':
      return 'ring-2 ring-[#FACC15]/90 shadow-[0_0_22px_rgba(249,115,22,0.62)]';
    case 'frame_royal_crown':
      return 'ring-2 ring-[#FDE047]/80 shadow-[0_0_18px_rgba(245,183,49,0.5)]';
    case 'frame_phoenix_ember':
      return 'ring-2 ring-[#FB923C]/85 shadow-[0_0_18px_rgba(249,115,22,0.52)]';
    case 'frame_celestial_lotus':
      return 'ring-2 ring-[#F9A8D4]/85 shadow-[0_0_16px_rgba(244,114,182,0.48)]';
    case 'frame_frost_dragon':
      return 'ring-2 ring-[#7DD3FC]/85 shadow-[0_0_18px_rgba(56,189,248,0.52)]';
    case 'frame_emerald_jade':
      return 'ring-2 ring-[#34D399]/80 shadow-[0_0_16px_rgba(16,185,129,0.48)]';
    case 'frame_nebula_aurora':
      return 'ring-2 ring-[#C084FC]/85 shadow-[0_0_18px_rgba(168,85,247,0.52)]';
    case 'frame_emerald':
      return 'ring-2 ring-emerald-400 shadow-[0_0_16px_rgba(52,211,153,0.45)]';
    case 'frame_gold':
      return 'ring-2 ring-[#F5B731] shadow-[0_0_16px_rgba(245,183,49,0.5)]';
    case 'frame_rose':
      return 'ring-2 ring-rose-400 shadow-[0_0_16px_rgba(251,113,133,0.45)]';
    case 'frame_star':
      return 'ring-2 ring-indigo-400 shadow-[0_0_16px_rgba(129,140,248,0.5)]';
    case 'frame_crown':
      return 'ring-2 ring-yellow-300 shadow-[0_0_18px_rgba(253,224,71,0.55)]';
    case 'frame_flame':
      return 'ring-2 ring-orange-400 shadow-[0_0_16px_rgba(251,146,60,0.5)]';
    case 'frame_wheel':
    case 'shop_frame_wheel':
      return 'ring-2 ring-[#38BDF8] shadow-[0_0_18px_rgba(56,189,248,0.55)]';
    case 'frame_courage':
      return 'ring-2 ring-[#FB7185] shadow-[0_0_18px_rgba(244,63,94,0.55)]';
    default:
      return 'ring-2 ring-[#F5B731]/70';
  }
}

export function getRoomBubbleClass(bubbleId?: string | null): string {
  switch (bubbleId) {
    case 'room_bubble_waves':
    case 'shop_room_waves':
      return 'bg-gradient-to-r from-[#0C4A6E]/92 via-[#0284C7]/85 to-[#0E7490]/92 border border-[#38BDF8]/65 text-[#E0F2FE] shadow-[0_2px_12px_rgba(56,189,248,0.3)]';
    case 'bubble_ocean':
    case 'shop_bubble_ocean':
      return 'bg-gradient-to-r from-[#1E1B4B]/92 via-[#3730A3]/85 to-[#0369A1]/88 border border-[#818CF8]/60 text-[#E0E7FF] shadow-[0_2px_10px_rgba(129,140,248,0.28)]';
    default:
      return 'bg-black/40 text-[#F7F5F0]';
  }
}

export function getShopTitleLabel(
  equippedTitleId?: string | null,
  profileTitle?: string | null,
): string | null {
  if (equippedTitleId === 'title_noble') return 'Noble';
  if (profileTitle && profileTitle !== 'None' && profileTitle.trim()) {
    return profileTitle.trim();
  }
  return null;
}

export interface UserGiftPackageItem {
  id: string;
  name: string;
  emoji: string;
  charmValue: number;
  coinValue: number;
  count: number;
  obtainedAt: number;
}

export type UserInventoryCategory =
  | 'frame'
  | 'ring'
  | 'entry'
  | 'room_bubble'
  | 'chat_bubble'
  | 'moments_card'
  | 'title';

export interface UserInventoryItem {
  id: string;
  name: string;
  emoji: string;
  category: UserInventoryCategory;
  count: number;
  obtainedAt: number;
}

export interface UserExtras {
  ownedItemIds: string[];
  equippedFrameId: string | null;
  equippedRingId: string | null;
  equippedEffectId: string | null;
  equippedChatBubbleId: string | null;
  equippedRoomBubbleId: string | null;
  equippedMomentsCardId: string | null;
  equippedTitleId: string | null;
  stealAttempts: number;
  giftPackage: UserGiftPackageItem[];
  inventoryItems: UserInventoryItem[];
  vipActive: boolean;
  vipLevel?: number;
  vipExpiresAt: number | null;
  vipGrowth: number;
  vipGrowthDateKey?: string;
  dailyVipGrowth?: number;
  yesterdayVipGrowth?: number;
  vipSpendRemainder: number;
  language: 'English' | 'Hinglish';
  soundEnabled: boolean;
  customAvatarUrl: string | null;
  profileBgUrl: string | null;
}

const DEFAULT_EXTRAS: UserExtras = {
  ownedItemIds: [],
  equippedFrameId: null,
  equippedRingId: null,
  equippedEffectId: null,
  equippedChatBubbleId: null,
  equippedRoomBubbleId: null,
  equippedMomentsCardId: null,
  equippedTitleId: null,
  stealAttempts: 2,
  giftPackage: [],
  inventoryItems: [],
  vipActive: false,
  vipLevel: 0,
  vipExpiresAt: null,
  vipGrowth: 0,
  vipGrowthDateKey: undefined,
  dailyVipGrowth: 0,
  yesterdayVipGrowth: 0,
  vipSpendRemainder: 0,
  language: 'English',
  soundEnabled: true,
  customAvatarUrl: null,
  profileBgUrl: null,
};

export function loadUserExtras(uid: string): UserExtras {
  try {
    const raw = window.localStorage.getItem(`lio_play_extras_${uid}`);
    if (!raw) return DEFAULT_EXTRAS;
    const parsed = JSON.parse(raw) as Partial<UserExtras>;
    return {
      ownedItemIds: Array.isArray(parsed.ownedItemIds) ? parsed.ownedItemIds : [],
      equippedFrameId: parsed.equippedFrameId ?? null,
      equippedRingId: parsed.equippedRingId ?? null,
      equippedEffectId: parsed.equippedEffectId ?? null,
      equippedChatBubbleId: parsed.equippedChatBubbleId ?? null,
      equippedRoomBubbleId: parsed.equippedRoomBubbleId ?? null,
      equippedMomentsCardId: parsed.equippedMomentsCardId ?? null,
      equippedTitleId: parsed.equippedTitleId ?? null,
      stealAttempts: typeof parsed.stealAttempts === 'number' ? Math.max(0, parsed.stealAttempts) : 2,
      giftPackage: Array.isArray(parsed.giftPackage) ? parsed.giftPackage : [],
      inventoryItems: Array.isArray(parsed.inventoryItems) ? parsed.inventoryItems : [],
      vipActive: Boolean(parsed.vipActive && (!parsed.vipExpiresAt || parsed.vipExpiresAt > Date.now())),
      vipLevel:
        typeof parsed.vipLevel === 'number' && Number.isFinite(parsed.vipLevel) && parsed.vipLevel >= 0
          ? Math.min(12, Math.floor(parsed.vipLevel))
          : undefined,
      vipExpiresAt:
        typeof parsed.vipExpiresAt === 'number' && Number.isFinite(parsed.vipExpiresAt) && parsed.vipExpiresAt > 0
          ? parsed.vipExpiresAt
          : null,
      vipGrowth: Math.max(0, Number(parsed.vipGrowth || 0)),
      vipGrowthDateKey: typeof parsed.vipGrowthDateKey === 'string' ? parsed.vipGrowthDateKey : undefined,
      dailyVipGrowth: Math.max(0, Number(parsed.dailyVipGrowth || 0)),
      yesterdayVipGrowth: Math.max(0, Number(parsed.yesterdayVipGrowth || 0)),
      vipSpendRemainder: Math.max(0, Math.floor(Number(parsed.vipSpendRemainder || 0))),
      language: parsed.language === 'Hinglish' ? 'Hinglish' : 'English',
      soundEnabled: parsed.soundEnabled !== false,
      customAvatarUrl: typeof parsed.customAvatarUrl === 'string' ? parsed.customAvatarUrl : null,
      profileBgUrl: typeof parsed.profileBgUrl === 'string' ? parsed.profileBgUrl : null,
    };
  } catch {
    return DEFAULT_EXTRAS;
  }
}

export function addVipGrowthToExtras(
  prev: UserExtras,
  growthDelta: number,
  nextRemainder?: number,
): UserExtras {
  const safeDelta = Math.max(0, Math.floor(growthDelta));
  const prevGrowth = Math.max(0, Number(prev.vipGrowth || 0));
  const nextGrowth = prevGrowth + safeDelta;
  const rollover = buildDailyVipGrowthRollover(prev, safeDelta);
  const prevGrowthLvl = getVipLevel(prevGrowth);
  const nextGrowthLvl = getVipLevel(nextGrowth);
  const prevEffectiveLvl = getEffectiveVipLevel(prev);
  // Only bump vipLevel if user actually crossed a higher growth threshold while VIP is active.
  // Never overwrite an admin-granted (higher OR lower) vipLevel on ordinary small spends.
  const nextVipLevel =
    prev.vipActive && nextGrowthLvl > prevGrowthLvl
      ? Math.max(prevEffectiveLvl, nextGrowthLvl)
      : prev.vipLevel;
  return {
    ...prev,
    vipLevel: nextVipLevel,
    vipGrowth: nextGrowth,
    vipGrowthDateKey: rollover.vipGrowthDateKey,
    dailyVipGrowth: rollover.dailyVipGrowth,
    yesterdayVipGrowth: rollover.yesterdayVipGrowth,
    vipSpendRemainder:
      typeof nextRemainder === 'number' ? nextRemainder : prev.vipSpendRemainder,
  };
}

export function saveUserExtras(uid: string, extras: UserExtras): void {
  try {
    window.localStorage.setItem(`lio_play_extras_${uid}`, JSON.stringify(extras));
  } catch {
    // Quota exceeded — drop large optional profileBgUrl so avatar & account extras persist cleanly
    try {
      const compact: UserExtras = { ...extras, profileBgUrl: null };
      window.localStorage.setItem(`lio_play_extras_${uid}`, JSON.stringify(compact));
    } catch {
      // Ignore unrecoverable storage errors
    }
  }
}

export function loadRoomCustomCover(roomId: string): string | null {
  try {
    const val = window.localStorage.getItem(`lio_play_room_cover_${roomId}`);
    return val || null;
  } catch {
    return null;
  }
}

export function saveRoomCustomCover(roomId: string, imageUrl: string | null): void {
  try {
    if (imageUrl) {
      window.localStorage.setItem(`lio_play_room_cover_${roomId}`, imageUrl);
    } else {
      window.localStorage.removeItem(`lio_play_room_cover_${roomId}`);
    }
  } catch {
    // Ignore storage quota errors
  }
}

export function loadRoomProfilePhoto(roomId: string): string | null {
  try {
    const val = window.localStorage.getItem(`lio_play_room_profile_${roomId}`);
    return val || null;
  } catch {
    return null;
  }
}

export function saveRoomProfilePhoto(roomId: string, imageUrl: string | null): void {
  try {
    if (imageUrl) {
      window.localStorage.setItem(`lio_play_room_profile_${roomId}`, imageUrl);
    } else {
      window.localStorage.removeItem(`lio_play_room_profile_${roomId}`);
    }
  } catch {
    // Ignore storage quota errors
  }
}

export function loadJoinedRoomBadges(uid: string): string[] {
  try {
    const raw = window.localStorage.getItem(`lio_play_room_badges_${uid}`);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed.filter((id) => typeof id === 'string') : [];
  } catch {
    return [];
  }
}

export function saveJoinedRoomBadges(uid: string, roomIds: string[]): void {
  try {
    window.localStorage.setItem(`lio_play_room_badges_${uid}`, JSON.stringify(roomIds));
  } catch {
    // Ignore storage quota errors
  }
}

export interface RelationshipTagMeta {
  id: import('../types').RelationshipTagId;
  label: string;
  subtitle: string;
  defaultMotto: string;
  accentFrom: string;
  accentTo: string;
  pillBg: string;
  pillBorder: string;
  pillText: string;
  skyFrom: string;
  skyVia: string;
  skyTo: string;
}

export const RELATIONSHIP_TAGS: RelationshipTagMeta[] = [
  {
    id: 'bro',
    label: 'Bro',
    subtitle: 'Blue Fist Bond',
    defaultMotto: 'Bro',
    accentFrom: '#60A5FA',
    accentTo: '#2563EB',
    pillBg: 'rgba(59, 130, 246, 0.25)',
    pillBorder: 'rgba(96, 165, 250, 0.6)',
    pillText: '#DBEAFE',
    skyFrom: '#60A5FA',
    skyVia: '#93C5FD',
    skyTo: '#E0F2FE',
  },
  {
    id: 'siblings',
    label: 'Siblings',
    subtitle: '4-Leaf Clover Bond',
    defaultMotto: 'Always got each other’s back!',
    accentFrom: '#2DD4BF',
    accentTo: '#0891B2',
    pillBg: 'rgba(20, 184, 166, 0.25)',
    pillBorder: 'rgba(45, 212, 191, 0.6)',
    pillText: '#CCFBF1',
    skyFrom: '#22D3EE',
    skyVia: '#67E8F9',
    skyTo: '#ECFEFF',
  },
  {
    id: 'confidant',
    label: 'Confidant',
    subtitle: 'Purple Puzzle Bond',
    defaultMotto: 'Friendship is priceless and lasts forever.',
    accentFrom: '#A855F7',
    accentTo: '#6D28D9',
    pillBg: 'rgba(139, 92, 246, 0.28)',
    pillBorder: 'rgba(167, 139, 250, 0.65)',
    pillText: '#EDE9FE',
    skyFrom: '#A78BFA',
    skyVia: '#C4B5FD',
    skyTo: '#F5F3FF',
  },
  {
    id: 'bestie',
    label: 'Bestie',
    subtitle: 'Pink Ribbon Bond',
    defaultMotto: 'Friendship is priceless and lasts forever.',
    accentFrom: '#F472B6',
    accentTo: '#DB2777',
    pillBg: 'rgba(236, 72, 153, 0.25)',
    pillBorder: 'rgba(244, 114, 182, 0.65)',
    pillText: '#FCE7F3',
    skyFrom: '#F472B6',
    skyVia: '#F9A8D4',
    skyTo: '#FDF2F8',
  },
  {
    id: 'guardian',
    label: 'Guardian',
    subtitle: 'Golden Shield Bond',
    defaultMotto: 'Standing strong together.',
    accentFrom: '#FB923C',
    accentTo: '#EA580C',
    pillBg: 'rgba(245, 158, 11, 0.25)',
    pillBorder: 'rgba(251, 146, 60, 0.65)',
    pillText: '#FFEDD5',
    skyFrom: '#FDBA74',
    skyVia: '#FED7AA',
    skyTo: '#FFF7ED',
  },
];

export function getRelationshipTagMeta(
  tagId: import('../types').RelationshipTagId | null | undefined,
): RelationshipTagMeta {
  return RELATIONSHIP_TAGS.find((t) => t.id === tagId) || RELATIONSHIP_TAGS[0];
}

export function getRelationshipTagLevelInfo(exp: number): {
  level: number;
  currentMin: number;
  nextTarget: number;
  progressPct: number;
} {
  const safe = Math.max(0, Math.floor(exp));
  if (safe >= 100000) {
    return {
      level: 4,
      currentMin: 100000,
      nextTarget: 300000,
      progressPct: Math.min(100, Math.round(((safe - 100000) / 200000) * 100)),
    };
  }
  if (safe >= 40000) {
    return {
      level: 3,
      currentMin: 40000,
      nextTarget: 100000,
      progressPct: Math.min(100, Math.round(((safe - 40000) / 60000) * 100)),
    };
  }
  if (safe >= 6000) {
    return {
      level: 2,
      currentMin: 6000,
      nextTarget: 40000,
      progressPct: Math.min(100, Math.round(((safe - 6000) / 34000) * 100)),
    };
  }
  return {
    level: 1,
    currentMin: 0,
    nextTarget: 6000,
    progressPct: Math.min(100, Math.round((safe / 6000) * 100)),
  };
}

export function loadUserBffBonds(uid: string): import('../types').BffTagBond[] {
  try {
    const raw = window.localStorage.getItem(`lio_play_bff_bonds_${uid}`);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function saveUserBffBonds(
  uid: string,
  bonds: import('../types').BffTagBond[],
): void {
  try {
    window.localStorage.setItem(`lio_play_bff_bonds_${uid}`, JSON.stringify(bonds));
  } catch {
    // Ignore storage quota errors
  }
}

export function awardBffTagExp(params: {
  ownerUid: string;
  partnerUid: string;
  partnerName: string;
  partnerPhoto?: string;
  tagId: import('../types').RelationshipTagId;
  expDelta: number;
  giftTypeId?: string;
}): { updatedList: import('../types').BffTagBond[]; bond: import('../types').BffTagBond } {
  const list = loadUserBffBonds(params.ownerUid);
  const now = Date.now();
  const meta = getRelationshipTagMeta(params.tagId);
  const existingIdx = list.findIndex(
    (b) => b.partnerUid === params.partnerUid && b.tagId === params.tagId,
  );

  let bond: import('../types').BffTagBond;
  if (existingIdx >= 0) {
    const prev = list[existingIdx];
    const nextTokens = params.giftTypeId
      ? Array.from(new Set([...prev.tokenGiftIds, params.giftTypeId]))
      : prev.tokenGiftIds;
    bond = {
      ...prev,
      partnerName: params.partnerName || prev.partnerName,
      partnerPhoto: params.partnerPhoto || prev.partnerPhoto,
      exp: prev.exp + Math.max(0, Math.floor(params.expDelta)),
      tokenGiftIds: nextTokens,
      updatedAt: now,
    };
    list[existingIdx] = bond;
  } else {
    bond = {
      id: `bff_${params.partnerUid}_${params.tagId}`,
      ownerUid: params.ownerUid,
      partnerUid: params.partnerUid,
      partnerName: params.partnerName || 'Friend',
      partnerPhoto: params.partnerPhoto,
      tagId: params.tagId,
      exp: Math.max(0, Math.floor(params.expDelta)),
      motto: meta.defaultMotto,
      tokenGiftIds: params.giftTypeId ? [params.giftTypeId] : [],
      createdAt: now,
      updatedAt: now,
    };
    list.unshift(bond);
  }

  saveUserBffBonds(params.ownerUid, list);
  try {
    window.dispatchEvent(new CustomEvent('lio-bff-updated'));
  } catch {
    // ignore
  }
  return { updatedList: list, bond };
}

export function updateBffBondMotto(
  ownerUid: string,
  bondId: string,
  motto: string,
): import('../types').BffTagBond[] {
  const list = loadUserBffBonds(ownerUid);
  const next = list.map((b) =>
    b.id === bondId ? { ...b, motto: motto.trim().slice(0, 80) || b.motto, updatedAt: Date.now() } : b,
  );
  saveUserBffBonds(ownerUid, next);
  try {
    window.dispatchEvent(new CustomEvent('lio-bff-updated'));
  } catch {
    // ignore
  }
  return next;
}

