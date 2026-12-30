import React, { useState } from 'react';
import { Gift, Lightbulb, ShoppingBag, X, Zap } from 'lucide-react';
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
    <div className="fixed bottom-4 inset-x-0 z-20 px-4 pointer-events-none">
      <div className="max-w-7xl mx-auto relative flex items-end justify-center sm:justify-end">
        {/* Milo tip speech card */}
        {tipIndex !== null && (
          <div className="pointer-events-auto absolute bottom-16 right-0 sm:right-2 w-[92vw] sm:w-96 rounded-2xl bg-[#FDFBF5] text-slate-900 px-4 py-3 shadow-2xl border border-amber-300/80 text-xs sm:text-sm font-bold leading-relaxed">
            <div className="flex items-start justify-between gap-3">
              <div className="flex items-start gap-2.5">
                <Lightbulb className="w-4 h-4 text-amber-500 shrink-0 mt-0.5" />
                <span>{tips[tipIndex]}</span>
              </div>
              <button
                type="button"
                onClick={() => setTipIndex(null)}
                className="text-slate-400 hover:text-slate-700 cursor-pointer shrink-0 p-0.5"
                aria-label="Đóng mẹo"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}

        {/* Sleek low-profile companion toolbar */}
        <div className="pointer-events-auto glass-pill rounded-2xl px-2.5 py-1.5 flex items-center gap-1 sm:gap-1.5 shadow-2xl">
          <button
            type="button"
            onClick={handleMiloClick}
            className="flex items-center gap-2 pr-2.5 pl-1 py-0.5 rounded-xl hover:bg-white/10 transition-colors cursor-pointer group"
            title={isVi ? 'Bấm để nghe mẹo thi Flyers từ Milo!' : 'Click Milo for a Flyers tip!'}
          >
            <Mascot
              mood={tipIndex !== null ? 'cheer' : 'happy'}
              hatId={state.profile.activeHatId}
              size={40}
              className="group-hover:scale-105 transition-transform"
            />
            <span className="hidden sm:inline text-xs font-extrabold text-amber-200 whitespace-nowrap">
              {isVi ? 'Mẹo Milo' : 'Milo Tip'}
            </span>
          </button>

          <span className="w-px h-6 bg-white/12" aria-hidden="true" />

          <button
            type="button"
            onClick={() => {
              sfx.click(state.profile.soundEnabled);
              onQuickStart();
            }}
            className="flex items-center gap-1.5 px-3 py-2 rounded-xl hover:bg-white/10 text-slate-200 hover:text-white text-xs font-bold cursor-pointer transition-colors whitespace-nowrap"
          >
            <Zap className="w-4 h-4 text-amber-400" />
            <span>{isVi ? 'Ôn nhanh' : 'Quick'}</span>
          </button>

          <button
            type="button"
            onClick={() => {
              sfx.click(state.profile.soundEnabled);
              onOpenQuests();
            }}
            className="relative flex items-center gap-1.5 px-3 py-2 rounded-xl hover:bg-white/10 text-slate-200 hover:text-white text-xs font-bold cursor-pointer transition-colors whitespace-nowrap"
          >
            <Gift className="w-4 h-4 text-rose-400" />
            <span>{isVi ? 'Nhiệm vụ' : 'Quests'}</span>
            {unclaimedQuestCount > 0 && (
              <span className="ml-0.5 px-1.5 py-0.5 rounded-md bg-rose-500 text-white text-[10px] font-black leading-none tabular-nums">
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
            className="flex items-center gap-1.5 px-3 py-2 rounded-xl hover:bg-white/10 text-slate-200 hover:text-white text-xs font-bold cursor-pointer transition-colors whitespace-nowrap"
          >
            <ShoppingBag className="w-4 h-4 text-sky-400" />
            <span>{isVi ? 'Cửa hàng' : 'Shop'}</span>
          </button>
        </div>
      </div>
    </div>
  );
};
