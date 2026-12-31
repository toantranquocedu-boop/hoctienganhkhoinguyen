import React from 'react';
import {
  AudioLines,
  BookOpen,
  Coins,
  Flame,
  Gamepad2,
  Gem,
  Home,
  LayoutGrid,
  Shield,
  Users,
  Volume2,
  VolumeX,
} from 'lucide-react';
import type { AppRoute, AppState } from '../types';
import { sfx } from '../utils/audio';

interface TopHudProps {
  state: AppState;
  route: AppRoute;
  onNavigate: (route: AppRoute) => void;
  onToggleSound: () => void;
  onToggleLang: () => void;
}

export const TopHud: React.FC<TopHudProps> = ({
  state,
  route,
  onNavigate,
  onToggleSound,
  onToggleLang,
}) => {
  const isVi = state.profile.language === 'vi';
  const totalShields = state.attempts.reduce((acc, a) => acc + a.shields, 0);

  const navItems: {
    id: AppRoute['name'];
    label: string;
    shortLabel: string;
    icon: React.ReactNode;
    route: AppRoute;
  }[] = [
    {
      id: 'lobby',
      label: isVi ? 'Vũ trụ' : 'Worlds',
      shortLabel: isVi ? 'Vũ trụ' : 'Worlds',
      icon: <Home className="w-4 h-4" />,
      route: { name: 'lobby' },
    },
    {
      id: 'practice',
      label: isVi ? 'Luyện tập' : 'Practice',
      shortLabel: isVi ? 'Luyện' : 'Drill',
      icon: <LayoutGrid className="w-4 h-4" />,
      route: { name: 'practice' },
    },
    {
      id: 'pronunciation',
      label: isVi ? 'Phát âm' : 'Pronounce',
      shortLabel: isVi ? 'Phát âm' : 'Sounds',
      icon: <AudioLines className="w-4 h-4" />,
      route: { name: 'pronunciation' },
    },
    {
      id: 'games',
      label: isVi ? 'Trò chơi' : 'Games',
      shortLabel: 'Game',
      icon: <Gamepad2 className="w-4 h-4" />,
      route: { name: 'games' },
    },
    {
      id: 'notebook',
      label: isVi ? 'Sổ tay' : 'Notebook',
      shortLabel: isVi ? 'Sổ tay' : 'Words',
      icon: <BookOpen className="w-4 h-4" />,
      route: { name: 'notebook' },
    },
    {
      id: 'parent',
      label: isVi ? 'Phụ huynh' : 'Parent',
      shortLabel: isVi ? 'Bố mẹ' : 'Parent',
      icon: <Users className="w-4 h-4" />,
      route: { name: 'parent' },
    },
  ];

  const handleNav = (r: AppRoute) => {
    sfx.click(state.profile.soundEnabled);
    onNavigate(r);
  };

  return (
    <header className="sticky top-0 z-30 w-full bg-[#090E1E]/85 backdrop-blur-md border-b border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4 sm:gap-8">
        {/* Zone 1: Single-line Brand Wordmark */}
        <button
          type="button"
          onClick={() => handleNav({ name: 'lobby' })}
          className="flex items-center gap-2.5 shrink-0 cursor-pointer group whitespace-nowrap"
        >
          <span className="w-8 h-8 rounded-xl bg-gradient-to-br from-amber-400 to-amber-600 flex items-center justify-center shadow-md shadow-amber-500/20 ring-1 ring-amber-200/40 group-hover:scale-105 transition-transform">
            <Shield className="w-4 h-4 text-amber-950 fill-amber-950/20 stroke-[2.5]" />
          </span>
          <span className="font-display font-extrabold text-lg tracking-tight text-white">
            Flyers Quest
          </span>
        </button>

        {/* Zone 2: Clean single-line text navigation links */}
        <nav className="hidden lg:flex items-center gap-5" aria-label="Điều hướng chính">
          {navItems.map((item) => {
            const active =
              route.name === item.id ||
              (item.id === 'lobby' && route.name === 'map') ||
              (item.id === 'practice' && route.name === 'grammar');
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleNav(item.route)}
                className={`relative py-1 text-sm font-bold transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                  active
                    ? 'text-amber-300'
                    : 'text-slate-300 hover:text-white'
                }`}
              >
                <span>{item.label}</span>
                {active && (
                  <span className="absolute -bottom-[19px] inset-x-0 h-0.5 bg-amber-400 rounded-full" />
                )}
              </button>
            );
          })}
        </nav>

        {/* Zone 3: Quiet unboxed progress stats & audio/lang controls */}
        <div className="flex items-center gap-3 sm:gap-4 shrink-0">
          <div className="flex items-center gap-3 text-xs sm:text-sm font-bold tabular-nums">
            <span
              className="hidden md:inline-flex items-center gap-1 text-orange-300"
              title={isVi ? 'Chuỗi ngày học liên tiếp' : 'Daily streak'}
            >
              <Flame className="w-4 h-4 text-orange-400 fill-orange-400/80" />
              {state.streakDays}
            </span>
            <span
              className="inline-flex items-center gap-1 text-amber-300"
              title="Xu thưởng"
            >
              <Coins className="w-4 h-4 text-amber-400" />
              {state.coins}
            </span>
            <span
              className="inline-flex items-center gap-1 text-sky-300"
              title={isVi ? 'Kim cương' : 'Diamonds'}
            >
              <Gem className="w-3.5 h-3.5 text-sky-400" />
              {state.diamonds}
            </span>
            <span
              className="hidden sm:inline-flex items-center gap-1 text-slate-200"
              title={isVi ? 'Tổng Khiên Cambridge đạt được' : 'Total Shields'}
            >
              <Shield className="w-3.5 h-3.5 text-amber-400 fill-amber-400/30" />
              {totalShields}
            </span>
          </div>

          <span className="h-4 w-px bg-white/15 hidden sm:block" aria-hidden="true" />

          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={onToggleSound}
              className="w-8 h-8 rounded-lg hover:bg-white/10 flex items-center justify-center text-slate-200 hover:text-white transition-colors cursor-pointer"
              title={state.profile.soundEnabled ? 'Tắt âm thanh' : 'Bật âm thanh'}
              aria-label="Toggle sound"
            >
              {state.profile.soundEnabled ? (
                <Volume2 className="w-4 h-4" />
              ) : (
                <VolumeX className="w-4 h-4 text-rose-400" />
              )}
            </button>

            <button
              type="button"
              onClick={onToggleLang}
              className="px-2 py-1 rounded-lg hover:bg-white/10 text-xs font-extrabold text-slate-200 hover:text-white transition-colors cursor-pointer whitespace-nowrap"
              title="Đổi ngôn ngữ giao diện VI / EN"
            >
              {isVi ? 'VI' : 'EN'}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile compact single-row navigation bar */}
      <nav
        className="lg:hidden border-t border-white/10 px-1.5 py-1.5 grid grid-cols-6 gap-0.5 bg-[#0B1226]/95"
        aria-label="Điều hướng di động"
      >
        {navItems.map((item) => {
          const active =
            route.name === item.id ||
            (item.id === 'lobby' && route.name === 'map') ||
            (item.id === 'practice' && route.name === 'grammar');
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => handleNav(item.route)}
              className={`py-1 px-1 rounded-lg text-[11px] font-bold flex flex-col items-center justify-center gap-0.5 cursor-pointer transition-colors ${
                active
                  ? 'bg-amber-400/15 text-amber-300'
                  : 'text-slate-300 hover:text-white'
              }`}
            >
              {item.icon}
              <span className="truncate max-w-full">{item.shortLabel}</span>
            </button>
          );
        })}
      </nav>
    </header>
  );
};
