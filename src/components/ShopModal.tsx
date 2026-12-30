import React, { useState } from 'react';
import { Check, Lock, X } from 'lucide-react';
import type { AppState, ShopItem } from '../types';
import { SHOP_HATS, THEME_SHOP_ITEMS } from '../data/themes';
import { Mascot } from './Mascot';
import { sfx } from '../utils/audio';

interface ShopModalProps {
  state: AppState;
  onClose: () => void;
  onBuyOrEquip: (item: ShopItem) => void;
}

export const ShopModal: React.FC<ShopModalProps> = ({ state, onClose, onBuyOrEquip }) => {
  const isVi = state.profile.language === 'vi';
  const [tab, setTab] = useState<'hat' | 'theme'>('hat');
  const items = tab === 'hat' ? SHOP_HATS : THEME_SHOP_ITEMS;

  return (
    <div className="fixed inset-0 z-50 bg-[#050814]/80 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="w-full max-w-2xl rounded-[26px] bg-[#111A33] border border-slate-700/80 shadow-2xl overflow-hidden text-white max-h-[90vh] flex flex-col">
        <div className="px-6 py-4 bg-[#172242] border-b border-white/10 flex items-center justify-between gap-3">
          <div className="flex items-center gap-3.5">
            <Mascot mood="cheer" hatId={state.profile.activeHatId} size={52} />
            <div>
              <h2 className="font-display text-xl sm:text-2xl font-extrabold leading-tight text-white">
                {isVi ? 'Cửa Hàng Phụ Kiện Milo' : 'Milo Observatory Shop'}
              </h2>
              <p className="text-xs font-bold text-amber-300 tabular-nums mt-0.5">
                {state.coins} Xu · {state.diamonds} {isVi ? 'Kim cương' : 'Diamonds'}
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="w-9 h-9 rounded-xl bg-white/10 hover:bg-white/20 flex items-center justify-center cursor-pointer transition-colors"
            aria-label="Đóng cửa hàng"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="px-6 pt-4 flex gap-2">
          <button
            type="button"
            onClick={() => setTab('hat')}
            className={`px-4 py-2 rounded-xl text-sm font-extrabold cursor-pointer transition-colors ${
              tab === 'hat' ? 'bg-amber-400 text-amber-950' : 'bg-white/8 text-slate-300 hover:bg-white/14'
            }`}
          >
            {isVi ? 'Mũ cho Milo' : 'Milo Hats'}
          </button>
          <button
            type="button"
            onClick={() => setTab('theme')}
            className={`px-4 py-2 rounded-xl text-sm font-extrabold cursor-pointer transition-colors ${
              tab === 'theme' ? 'bg-sky-400 text-sky-950' : 'bg-white/8 text-slate-300 hover:bg-white/14'
            }`}
          >
            {isVi ? 'Hình nền phòng thi' : 'Exam Themes'}
          </button>
        </div>

        <div className="p-6 grid grid-cols-1 sm:grid-cols-2 gap-3 overflow-y-auto">
          {items.map((item) => {
            const owned =
              item.type === 'hat'
                ? state.unlockedHatIds.includes(item.id)
                : state.unlockedThemeIds.includes(item.id);
            const active =
              item.type === 'hat'
                ? state.profile.activeHatId === item.id
                : state.profile.activeThemeId === item.id;
            const canAfford =
              state.coins >= item.priceCoins && state.diamonds >= item.priceDiamonds;

            return (
              <div
                key={item.id}
                className={`rounded-2xl p-4 border flex flex-col justify-between gap-3 ${
                  active
                    ? 'bg-emerald-500/12 border-emerald-400/70'
                    : 'bg-white/[0.04] border-white/10'
                }`}
              >
                <div className="flex items-start gap-3">
                  <div className="w-11 h-11 rounded-xl bg-white/8 border border-white/10 flex items-center justify-center text-xl shrink-0">
                    {item.preview}
                  </div>
                  <div>
                    <h3 className="font-display font-bold text-base leading-snug text-white">
                      {isVi ? item.nameVi : item.nameEn}
                    </h3>
                    <p className="text-xs text-slate-300 mt-0.5">{item.descriptionVi}</p>
                  </div>
                </div>

                {active ? (
                  <div className="py-2 rounded-xl bg-emerald-500/20 text-emerald-200 text-xs font-extrabold flex items-center justify-center gap-1">
                    <Check className="w-4 h-4" />
                    {isVi ? 'Đang sử dụng' : 'Equipped'}
                  </div>
                ) : owned ? (
                  <button
                    type="button"
                    onClick={() => {
                      sfx.click(state.profile.soundEnabled);
                      onBuyOrEquip(item);
                    }}
                    className="btn-3d btn-3d-cyan py-2 rounded-xl text-xs font-extrabold cursor-pointer"
                  >
                    {isVi ? 'Trang bị ngay' : 'Equip'}
                  </button>
                ) : (
                  <button
                    type="button"
                    disabled={!canAfford}
                    onClick={() => {
                      sfx.coin(state.profile.soundEnabled);
                      onBuyOrEquip(item);
                    }}
                    className={`py-2 rounded-xl text-xs font-extrabold flex items-center justify-center gap-1.5 tabular-nums ${
                      canAfford
                        ? 'btn-3d btn-3d-gold cursor-pointer'
                        : 'bg-white/8 text-slate-400 cursor-not-allowed'
                    }`}
                  >
                    {!canAfford && <Lock className="w-3.5 h-3.5" />}
                    <span>
                      {item.priceCoins} Xu
                      {item.priceDiamonds > 0 ? ` + ${item.priceDiamonds} Kim cương` : ''}
                    </span>
                  </button>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
