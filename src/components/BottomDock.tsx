import React, { useState } from 'react';
import { BookOpen, Compass, Gift, ShoppingBag, Users, Zap } from 'lucide-react';
import type { AppRoute, AppState } from '../types';
import { MILO_TIPS_EN, MILO_TIPS_VI } from '../data/worlds';
import { Mascot } from './Mascot';
import { sfx } from '../utils/audio';

interface BottomDockProps {
  state: AppState;
  onNavigate: (route: AppRoute) => void;
  onOpenShop: () => void;
  onOpenQuests: () => void;
  onQuickStart: () => void;
  unclaimedQuestCount: number;
}

export const BottomDock: React.FC<BottomDockProps> = ({
  state,
  onNavigate,
  onOpenShop,
  onOpenQuests,
  onQuickStart,
  unclaimedQuestCount,
}) => {
  const isVi = state.profile.language === 'vi';
  const [tipIndex, setTipIndex] = useState<number | null>(null);

  const tips = isVi ? MILO_TIPS_VI : MILO_TIPS_EN;

  const handleMiloClick = () => {
    sfx.pop(state.profile.soundEnabled);
    setTipIndex((prev) => (prev === null ? 0 : (prev + 1) % tips.length));
  };

  return (
    <div className="fixed bottom-3 inset-x-0 z-20 px-3 pointer-events-none">
      <div className="max-w-4xl mx-auto relative flex items-end justify-center">
        {/* Milo tip speech bubble */}
        {tipIndex !== null && (
          <div className="pointer-events-auto absolute -top-24 sm:-top-20 left-1/2 -translate-x-1/2 w-[90%] max-w-md rounded-2xl bg-[#FFFDF8] text-[#1E1B4B] px-4 py-2.5 shadow-2xl border-2 border-amber-300 text-xs sm:text-sm font-bold leading-snug">
            <div className="flex items-start justify-between gap-2">
              <span>💡 {tips[tipIndex]}</span>
              <button
                type="button"
                onClick={() => setTipIndex(null)}
                className="text-slate-400 hover:text-slate-700 text-xs font-black cursor-pointer"
                aria-label="Đóng mẹo"
              >
                ✕
              </button>
            </div>
          </div>
        )}

        <div className="pointer-events-auto glass-pill rounded-full px-3 sm:px-5 py-2 flex items-center gap-1 sm:gap-3 shadow-2xl border-2 border-white/20">
          <button
            type="button"
            onClick={() => {
              sfx.click(state.profile.soundEnabled);
              onNavigate({ name: 'map', worldId: 'mock' });
            }}
            className="flex flex-col items-center px-2 sm:px-3 py-1 rounded-2xl hover:bg-white/10 text-purple-100 cursor-pointer transition-colors"
          >
            <Compass className="w-5 h-5 text-sky-300" />
            <span className="text-[10px] sm:text-[11px] font-bold mt-0.5 whitespace-nowrap">
              {isVi ? 'Bản đồ' : 'Roadmap'}
            </span>
          </button>

          <button
            type="button"
            onClick={() => {
              sfx.click(state.profile.soundEnabled);
              onQuickStart();
            }}
            className="flex flex-col items-center px-2 sm:px-3 py-1 rounded-2xl hover:bg-white/10 text-purple-100 cursor-pointer transition-colors"
          >
            <Zap className="w-5 h-5 text-amber-300" />
            <span className="text-[10px] sm:text-[11px] font-bold mt-0.5 whitespace-nowrap">
              {isVi ? 'Ôn nhanh' : 'Quick'}
            </span>
          </button>

          <button
            type="button"
            onClick={() => {
              sfx.click(state.profile.soundEnabled);
              onNavigate({ name: 'notebook' });
            }}
            className="hidden sm:flex flex-col items-center px-3 py-1 rounded-2xl hover:bg-white/10 text-purple-100 cursor-pointer transition-colors"
          >
            <BookOpen className="w-5 h-5 text-emerald-300" />
            <span className="text-[11px] font-bold mt-0.5 whitespace-nowrap">
              {isVi ? 'Sổ tay' : 'Notebook'}
            </span>
          </button>

          {/* Center Milo */}
          <button
            type="button"
            onClick={handleMiloClick}
            className="-mt-10 sm:-mt-12 mx-1 sm:mx-2 shrink-0 hover:scale-110 active:scale-95 transition-transform cursor-pointer group relative"
            title={isVi ? 'Bấm để nghe mẹo thi Flyers từ Milo!' : 'Click Milo for a Flyers tip!'}
          >
            <div className="absolute inset-2 rounded-full bg-amber-400/30 blur-lg group-hover:bg-amber-300/45 transition-colors" />
            <Mascot
              mood={tipIndex !== null ? 'cheer' : 'happy'}
              hatId={state.profile.activeHatId}
              size={72}
              className="relative drop-shadow-[0_8px_16px_rgba(0,0,0,0.45)]"
            />
          </button>

          <button
            type="button"
            onClick={() => {
              sfx.click(state.profile.soundEnabled);
              onOpenQuests();
            }}
            className="relative flex flex-col items-center px-2 sm:px-3 py-1 rounded-2xl hover:bg-white/10 text-purple-100 cursor-pointer transition-colors"
          >
            <Gift className="w-5 h-5 text-pink-300" />
            <span className="text-[10px] sm:text-[11px] font-bold mt-0.5 whitespace-nowrap">
              {isVi ? 'Nhiệm vụ' : 'Quests'}
            </span>
            {unclaimedQuestCount > 0 && (
              <span className="absolute top-0 right-1 w-4 h-4 rounded-full bg-[#FF5E5B] text-white text-[10px] font-black flex items-center justify-center shadow">
                {unclaimedQuestCount}
              </span>
            )}
          </button>

          <button
            type="button"
            onClick={() => {
              sfx.click(state.profile.soundEnabled);
              onOpenShop();
            }}
            className="flex flex-col items-center px-2 sm:px-3 py-1 rounded-2xl hover:bg-white/10 text-purple-100 cursor-pointer transition-colors"
          >
            <ShoppingBag className="w-5 h-5 text-amber-300" />
            <span className="text-[10px] sm:text-[11px] font-bold mt-0.5 whitespace-nowrap">
              {isVi ? 'Cửa hàng' : 'Shop'}
            </span>
          </button>

          <button
            type="button"
            onClick={() => {
              sfx.click(state.profile.soundEnabled);
              onNavigate({ name: 'parent' });
            }}
            className="hidden sm:flex flex-col items-center px-3 py-1 rounded-2xl hover:bg-white/10 text-purple-100 cursor-pointer transition-colors"
          >
            <Users className="w-5 h-5 text-violet-300" />
            <span className="text-[11px] font-bold mt-0.5 whitespace-nowrap">
              {isVi ? 'Phụ huynh' : 'Parent'}
            </span>
          </button>
        </div>
      </div>
    </div>
  );
};
