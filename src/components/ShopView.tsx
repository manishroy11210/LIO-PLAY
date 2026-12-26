import { useState } from 'react';
import {
  ArrowLeft,
  Award,
  Backpack,
  Check,
  Crown,
  Flame,
  Gem,
  Gift,
  Heart,
  IdCard,
  MessageCircle,
  Mic,
  Radio,
  Shield,
  ShoppingBag,
  Sparkles,
  Star,
  BookOpen,
  Zap,
} from 'lucide-react';
import {
  SHOP_ITEMS,
  type DecorationSubSection,
  type ItemsSubSection,
  type RelationshipSubSection,
  type ShopCategory,
  type ShopItem,
  type UserExtras,
  type VoiceRoomSubSection,
} from '../lib/shopCatalog';
import type { UserAccount } from '../types';
import { LioCoinIcon } from './LioCoinIcon';
import { AvatarFrameOverlay, getFrameAvatarInsetStyle } from './AvatarFrameOverlay';

interface ShopViewProps {
  user: UserAccount | null;
  extras: UserExtras;
  initialCategory?: ShopCategory;
  onBack: () => void;
  onSignIn: () => void;
  onOpenWallet: () => void;
  onOpenInventory: () => void;
  onBuyItem: (item: ShopItem) => Promise<void>;
  onEquipItem: (item: ShopItem) => void;
}

const TABS: Array<{ id: ShopCategory; label: string }> = [
  { id: 'relationship', label: 'Relationship' },
  { id: 'decorations', label: 'Decorations' },
  { id: 'voiceroom', label: 'Voice Room' },
  { id: 'items', label: 'Items' },
  { id: 'family_item', label: 'Family Item' },
];

function renderShopIcon(iconKey: ShopItem['iconKey']) {
  const cls = 'w-8 h-8 text-white drop-shadow';
  switch (iconKey) {
    case 'ring_crystal':
    case 'ring_diamond':
    case 'ring_platinum':
      return <Gem className={cls} />;
    case 'ring_heart':
    case 'ring_swan':
      return <Heart className={cls} />;
    case 'ring_flower':
    case 'ring_butterfly':
    case 'ring_unicorn':
      return <Sparkles className={cls} />;
    case 'frame_emerald':
      return <Shield className={cls} />;
    case 'frame_gold':
    case 'frame_crown':
      return <Crown className={cls} />;
    case 'frame_rose':
      return <Heart className={cls} />;
    case 'frame_star':
      return <Star className={cls} />;
    case 'frame_flame':
      return <Flame className={cls} />;
    case 'fx_wave_gold':
    case 'fx_wave_teal':
      return <Mic className={cls} />;
    case 'fx_spotlight':
    case 'fx_entrance':
      return <Radio className={cls} />;
    case 'item_logbook':
      return <BookOpen className={cls} />;
    case 'item_charm_15':
    case 'item_charm_20':
      return <Zap className={cls} />;
    case 'item_growth':
      return <Award className={cls} />;
    case 'item_fancy_id':
      return <IdCard className={cls} />;
  }
}

export function ShopView({
  user,
  extras,
  initialCategory = 'relationship',
  onBack,
  onSignIn,
  onOpenWallet,
  onOpenInventory,
  onBuyItem,
  onEquipItem,
}: ShopViewProps) {
  const [category, setCategory] = useState<ShopCategory>(initialCategory);
  const [relationshipSection, setRelationshipSection] = useState<RelationshipSubSection>('ring');
  const [decorationSection, setDecorationSection] = useState<DecorationSubSection>('frame');
  const [voiceRoomSection, setVoiceRoomSection] = useState<VoiceRoomSubSection>('entry_effect');
  const [itemsSection, setItemsSection] = useState<ItemsSubSection>('red_packet');
  const [buyingId, setBuyingId] = useState<string | null>(null);
  const [notice, setNotice] = useState<string | null>(null);

  const items = SHOP_ITEMS.filter((item) => {
    if (item.category !== category) return false;
    if (category === 'relationship') {
      return (item.section ?? 'ring') === relationshipSection;
    }
    if (category === 'decorations') {
      return (item.section ?? 'frame') === decorationSection;
    }
    if (category === 'voiceroom') {
      return (item.section ?? 'entry_effect') === voiceRoomSection;
    }
    if (category === 'items') {
      return (item.section ?? 'red_packet') === itemsSection;
    }
    return true;
  });

  const handleBuy = async (item: ShopItem) => {
    if (!user) {
      onSignIn();
      return;
    }
    setNotice(null);
    if (user.coins < item.price) {
      setNotice(`Need ${item.price.toLocaleString()} Lio Coin for ${item.name}. Top up in Wallet!`);
      return;
    }
    setBuyingId(item.id);
    try {
      await onBuyItem(item);
      setNotice(`${item.name} unlocked and added to My Inventory!`);
    } catch (err) {
      setNotice(err instanceof Error ? err.message : 'Purchase failed.');
    } finally {
      setBuyingId(null);
    }
  };

  const isEquipped = (item: ShopItem) =>
    extras.equippedFrameId === item.id ||
    extras.equippedRingId === item.id ||
    extras.equippedEffectId === item.id ||
    extras.equippedChatBubbleId === item.id ||
    extras.equippedRoomBubbleId === item.id;

  return (
    <div className="space-y-5 pb-24 md:pb-12 max-w-4xl mx-auto">
      {/* Header */}
      <div className="flex items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <button
            onClick={onBack}
            aria-label="Back"
            className="min-h-[42px] min-w-[42px] rounded-xl bg-[#24191F] hover:bg-[#31222A] flex items-center justify-center text-[#F7F5F0] cursor-pointer"
          >
            <ArrowLeft className="w-5 h-5" />
          </button>
          <h1 className="font-display text-2xl font-bold text-[#F7F5F0]">Shop</h1>
        </div>
        <button
          type="button"
          onClick={onOpenInventory}
          aria-label="Open Inventory"
          className="min-h-[40px] px-3.5 rounded-xl bg-[#F5B731]/18 hover:bg-[#F5B731]/28 border border-[#F5B731]/40 flex items-center gap-2 text-[#FFE6A3] text-xs font-bold transition-colors cursor-pointer shrink-0"
        >
          <Backpack className="w-4 h-4 text-[#F5B731]" />
          <span>Inventory</span>
        </button>
      </div>

      {/* Balance Bar */}
      <div className="rounded-2xl bg-[#24191F] border border-[#F5B731]/25 px-4 py-3 flex items-center justify-between gap-3">
        <span className="text-xs font-medium text-[#A9A4B2]">Balance</span>
        <button
          onClick={() => (user ? onOpenWallet() : onSignIn())}
          className="flex items-center gap-2 tabular-nums cursor-pointer"
        >
          <LioCoinIcon size="sm" />
          <span className="text-sm font-bold text-[#FFE6A3]">
            {user ? user.coins.toLocaleString() : '0'} Lio Coin
          </span>
          <span className="px-2 py-0.5 rounded-md bg-[#22C55E] text-[#052E16] text-[11px] font-bold">
            +
          </span>
        </button>
      </div>

      {/* Category Tabs */}
      <div className="flex items-center gap-2 overflow-x-auto no-scrollbar border-b border-white/10 pb-2.5">
        {TABS.map((t) => {
          const active = category === t.id;
          return (
            <button
              key={t.id}
              onClick={() => {
                setCategory(t.id);
                setNotice(null);
              }}
              className={`min-h-[38px] px-4 py-1.5 rounded-xl text-xs font-semibold whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                active
                  ? 'bg-[#F5B731] text-[#140E07]'
                  : 'text-[#C9C3D1] hover:text-[#F7F5F0] hover:bg-white/6'
              }`}
            >
              {t.label}
            </button>
          );
        })}
      </div>

      {category === 'relationship' && (
        <div className="grid grid-cols-2 gap-2 p-1 rounded-2xl bg-[#24191F] border border-white/10">
          {(
            [
              { id: 'ring', label: 'Ring', Icon: Gem },
              { id: 'bff', label: 'BFF', Icon: Heart },
            ] as const
          ).map(({ id, label, Icon }) => {
            const active = relationshipSection === id;
            return (
              <button
                key={id}
                type="button"
                onClick={() => {
                  setRelationshipSection(id);
                  setNotice(null);
                }}
                className={`min-h-[40px] rounded-xl text-xs font-bold flex items-center justify-center gap-1.5 transition-colors cursor-pointer ${
                  active
                    ? 'bg-[#F5B731] text-[#140E07]'
                    : 'text-[#C9C3D1] hover:text-[#F7F5F0] hover:bg-white/5'
                }`}
              >
                <Icon className="w-4 h-4" />
                <span>{label}</span>
              </button>
            );
          })}
        </div>
      )}

      {category === 'decorations' && (
        <div className="grid grid-cols-3 gap-2 p-1 rounded-2xl bg-[#24191F] border border-white/10">
          {(
            [
              { id: 'frame', label: 'Frame', Icon: Shield },
              { id: 'chat_bubble', label: 'Chat Bubble', Icon: MessageCircle },
              { id: 'profile_effect', label: 'Profile Effect', Icon: Sparkles },
            ] as const
          ).map(({ id, label, Icon }) => {
            const active = decorationSection === id;
            return (
              <button
                key={id}
                type="button"
                onClick={() => {
                  setDecorationSection(id);
                  setNotice(null);
                }}
                className={`min-h-[40px] px-2 rounded-xl text-xs font-bold flex items-center justify-center gap-1.5 transition-colors cursor-pointer ${
                  active
                    ? 'bg-[#F5B731] text-[#140E07]'
                    : 'text-[#C9C3D1] hover:text-[#F7F5F0] hover:bg-white/5'
                }`}
              >
                <Icon className="w-3.5 h-3.5 shrink-0" />
                <span className="truncate">{label}</span>
              </button>
            );
          })}
        </div>
      )}

      {category === 'voiceroom' && (
        <div className="grid grid-cols-3 gap-2 p-1 rounded-2xl bg-[#24191F] border border-white/10">
          {(
            [
              { id: 'entry_effect', label: 'Entry Effect', Icon: Radio },
              { id: 'room_bubble', label: 'Room Bubble', Icon: MessageCircle },
              { id: 'room_themes', label: 'Room Themes', Icon: Star },
            ] as const
          ).map(({ id, label, Icon }) => {
            const active = voiceRoomSection === id;
            return (
              <button
                key={id}
                type="button"
                onClick={() => {
                  setVoiceRoomSection(id);
                  setNotice(null);
                }}
                className={`min-h-[40px] px-2 rounded-xl text-xs font-bold flex items-center justify-center gap-1.5 transition-colors cursor-pointer ${
                  active
                    ? 'bg-[#F5B731] text-[#140E07]'
                    : 'text-[#C9C3D1] hover:text-[#F7F5F0] hover:bg-white/5'
                }`}
              >
                <Icon className="w-3.5 h-3.5 shrink-0" />
                <span className="truncate">{label}</span>
              </button>
            );
          })}
        </div>
      )}

      {category === 'items' && (
        <div className="grid grid-cols-2 gap-2 p-1 rounded-2xl bg-[#24191F] border border-white/10">
          {(
            [
              { id: 'red_packet', label: 'Red Packet', Icon: Gift },
              { id: 'visitor_card', label: 'Visitor Card', Icon: IdCard },
            ] as const
          ).map(({ id, label, Icon }) => {
            const active = itemsSection === id;
            return (
              <button
                key={id}
                type="button"
                onClick={() => {
                  setItemsSection(id);
                  setNotice(null);
                }}
                className={`min-h-[40px] rounded-xl text-xs font-bold flex items-center justify-center gap-1.5 transition-colors cursor-pointer ${
                  active
                    ? 'bg-[#F5B731] text-[#140E07]'
                    : 'text-[#C9C3D1] hover:text-[#F7F5F0] hover:bg-white/5'
                }`}
              >
                <Icon className="w-4 h-4 shrink-0" />
                <span>{label}</span>
              </button>
            );
          })}
        </div>
      )}

      {notice && (
        <div className="rounded-2xl bg-[#2EC4B6]/15 border border-[#2EC4B6]/30 px-4 py-3 text-xs text-[#7AE5DB]">
          {notice}
        </div>
      )}

      {items.length === 0 ? (
        (() => {
          const sectionName =
            category === 'relationship'
              ? relationshipSection === 'ring'
                ? 'Ring'
                : 'BFF'
              : category === 'decorations'
                ? decorationSection === 'frame'
                  ? 'Frame'
                  : decorationSection === 'chat_bubble'
                    ? 'Chat Bubble'
                    : 'Profile Effect'
                : category === 'voiceroom'
                  ? voiceRoomSection === 'entry_effect'
                    ? 'Entry Effect'
                    : voiceRoomSection === 'room_bubble'
                      ? 'Room Bubble'
                      : 'Room Themes'
                  : category === 'items'
                    ? itemsSection === 'red_packet'
                      ? 'Red Packet'
                      : 'Visitor Card'
                    : category === 'family_item'
                      ? 'Family Item'
                      : null;
          return (
            <div className="rounded-3xl bg-[#24191F] border border-white/8 p-12 text-center space-y-2">
              <ShoppingBag className="w-10 h-10 text-[#A9A4B2] mx-auto" />
              <h2 className="font-display text-lg font-semibold text-[#F7F5F0]">
                {sectionName ? `No ${sectionName} items available` : 'No items available'}
              </h2>
              <p className="text-xs text-[#A9A4B2]">
                {sectionName
                  ? `There are currently no items in the ${sectionName} section.`
                  : 'There are currently no items in this shop category.'}
              </p>
            </div>
          );
        })()
      ) : (
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-3.5">
          {items.map((item) => {
            const owned = extras.ownedItemIds.includes(item.id);
            const equipped = isEquipped(item);
            const equippable =
              item.category === 'decorations' ||
              item.category === 'relationship' ||
              item.category === 'voiceroom';
            return (
              <div
                key={item.id}
                className="rounded-2xl bg-[#24191F] border border-white/8 p-3.5 flex flex-col justify-between gap-3"
              >
                <div className="space-y-2.5">
                  <div
                    className="relative aspect-square rounded-2xl flex items-center justify-center overflow-hidden"
                    style={{
                      background: item.frameImage
                        ? `radial-gradient(circle at 50% 48%, ${item.accentFrom}55, #140D16 74%)`
                        : `linear-gradient(135deg, ${item.accentFrom}33, ${item.accentTo}66)`,
                    }}
                  >
                    {item.frameImage ? (
                      <div className="relative w-20 h-20 sm:w-[88px] sm:h-[88px] flex items-center justify-center">
                        <div
                          className="w-full h-full rounded-full overflow-hidden bg-[#241925] flex items-center justify-center shadow-lg"
                          style={getFrameAvatarInsetStyle(item.id)}
                        >
                          {extras.customAvatarUrl || user?.photoURL ? (
                            <img
                              src={extras.customAvatarUrl || user?.photoURL}
                              alt={item.name}
                              referrerPolicy="no-referrer"
                              className="w-full h-full object-cover"
                            />
                          ) : (
                            <div
                              className="w-full h-full flex items-center justify-center"
                              style={{
                                background: `linear-gradient(135deg, ${item.accentFrom}, ${item.accentTo})`,
                              }}
                            >
                              {renderShopIcon(item.iconKey)}
                            </div>
                          )}
                        </div>
                        <AvatarFrameOverlay frameId={item.id} variant="preview" />
                      </div>
                    ) : (
                      <div
                        className="w-16 h-16 rounded-full flex items-center justify-center shadow-lg ring-2 ring-white/25"
                        style={{
                          background: `linear-gradient(135deg, ${item.accentFrom}, ${item.accentTo})`,
                        }}
                      >
                        {renderShopIcon(item.iconKey)}
                      </div>
                    )}
                    {item.tag && (
                      <span className="absolute top-2 left-2 z-30 px-2 py-0.5 rounded-md bg-black/60 text-[#FFE6A3] text-[10px] font-semibold">
                        {item.tag}
                      </span>
                    )}
                  </div>

                  <div className="space-y-0.5 text-center">
                    <p className="text-sm font-semibold text-[#F7F5F0] truncate">
                      {item.name}
                    </p>
                    <p className="text-[11px] text-[#A9A4B2] truncate">{item.subtitle}</p>
                    <p className="text-xs font-bold text-[#F5B731] tabular-nums flex items-center justify-center gap-1 pt-0.5">
                      <LioCoinIcon size="xs" />
                      {item.price.toLocaleString()}
                    </p>
                  </div>
                </div>

                {owned ? (
                  equippable ? (
                    <button
                      onClick={() => onEquipItem(item)}
                      className={`min-h-[40px] w-full rounded-xl text-xs font-bold flex items-center justify-center gap-1 cursor-pointer ${
                        equipped
                          ? 'bg-[#2EC4B6]/20 text-[#7AE5DB] border border-[#2EC4B6]/40'
                          : 'bg-white/10 hover:bg-white/16 text-[#F7F5F0]'
                      }`}
                    >
                      {equipped && <Check className="w-3.5 h-3.5" />}
                      {equipped ? 'Equipped' : 'Equip'}
                    </button>
                  ) : (
                    <div className="min-h-[40px] w-full rounded-xl bg-[#2EC4B6]/15 text-[#7AE5DB] text-xs font-semibold flex items-center justify-center gap-1">
                      <Check className="w-3.5 h-3.5" />
                      Owned
                    </div>
                  )
                ) : (
                  <button
                    onClick={() => handleBuy(item)}
                    disabled={buyingId === item.id}
                    className="min-h-[40px] w-full rounded-xl bg-[#F5B731] hover:bg-[#f7c450] text-[#140E07] text-xs font-bold transition-colors disabled:opacity-50 cursor-pointer"
                  >
                    {buyingId === item.id ? 'Buying...' : 'Buy Now'}
                  </button>
                )}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
