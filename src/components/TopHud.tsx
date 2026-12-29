import React from 'react';
import {
  BookOpen,
  Flame,
  Gamepad2,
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

  const navItems: { id: AppRoute['name']; label: string; shortLabel: string; icon: React.ReactNode; route: AppRoute; badge?: string }[] = [
    { id: 'lobby', label: isVi ? 'Vũ trụ' : 'Lobby', shortLabel: isVi ? 'Vũ trụ' : 'Home', icon: <Home className="w-4 h-4" />, route: { name: 'lobby' } },
    { id: 'practice', label: isVi ? 'Luyện tập' : 'Practice', shortLabel: isVi ? 'Luyện' : 'Drill', icon: <LayoutGrid className="w-4 h-4" />, route: { name: 'practice' } },
    { id: 'games', label: isVi ? 'Mini-Game' : 'Games', shortLabel: 'Game', icon: <Gamepad2 className="w-4 h-4" />, route: { name: 'games' }, badge: 'FUN' },
    { id: 'notebook', label: isVi ? 'Sổ tay' : 'Notebook', shortLabel: isVi ? 'Sổ tay' : 'Words', icon: <BookOpen className="w-4 h-4" />, route: { name: 'notebook' } },
    { id: 'parent', label: isVi ? 'Phụ huynh' : 'Parent', shortLabel: isVi ? 'Bố mẹ' : 'Parent', icon: <Users className="w-4 h-4" />, route: { name: 'parent' } },
  ];

  const handleNav = (r: AppRoute) => {
    sfx.click(state.profile.soundEnabled);
    onNavigate(r);
  };

  return (
    <header className="sticky top-0 z-30 w-full px-3 sm:px-6 pt-3">
      <div className="max-w-7xl mx-auto glass-pill rounded-full px-3 py-2 flex items-center justify-between gap-2">
        {/* Brand */}
        <button
          type="button"
          onClick={() => handleNav({ name: 'lobby' })}
          className="flex items-center gap-2 shrink-0 cursor-pointer group"
        >
          <div className="w-9 h-9 rounded-full bg-gradient-to-br from-[#FFB830] to-[#F97316] flex items-center justify-center shadow-lg border-2 border-white/60 group-hover:scale-105 transition-transform">
            <span className="font-display font-extrabold text-sm text-[#3A1F00]">FQ</span>
          </div>
          <div className="hidden sm:flex flex-col text-left leading-none">
            <span className="font-display font-extrabold text-base tracking-tight text-white">
              Flyers Quest
            </span>
            <span className="text-[10px] font-bold text-sky-300">
              Cambridge A2
            </span>
          </div>
        </button>

        {/* Center Nav Pills (desktop) */}
        <nav className="hidden lg:flex items-center gap-1" aria-label="Điều hướng chính">
          {navItems.map((item) => {
            const active =
              route.name === item.id ||
              (item.id === 'lobby' && route.name === 'map');
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleNav(item.route)}
                className={`relative px-3.5 py-1.5 rounded-full text-sm font-bold flex items-center gap-1.5 transition-all cursor-pointer ${
                  active
                    ? 'bg-white text-[#2B1B68] shadow-md'
                    : 'text-purple-100 hover:bg-white/12'
                }`}
              >
                {item.icon}
                <span>{item.label}</span>
                {item.badge && !active && (
                  <span className="ml-0.5 px-1.5 py-0.5 rounded-full text-[9px] font-black bg-emerald-400 text-emerald-950 leading-none">
                    {item.badge}
                  </span>
                )}
              </button>
            );
          })}
        </nav>

        {/* Right HUD Counters */}
        <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
          <div
            className="hidden md:flex items-center gap-1 px-2.5 py-1 rounded-full bg-orange-500/20 border border-orange-400/40 text-orange-200 text-xs font-extrabold"
            title={isVi ? 'Chuỗi ngày học liên tiếp' : 'Daily streak'}
          >
            <Flame className="w-3.5 h-3.5 text-orange-400 fill-orange-400" />
            <span>{state.streakDays}</span>
          </div>

          <div
            className="flex items-center gap-1 px-2.5 py-1 rounded-full bg-amber-500/20 border border-amber-400/40 text-amber-200 text-xs font-extrabold"
            title="Coin"
          >
            <span className="inline-flex w-4 h-4 rounded-full bg-gradient-to-b from-amber-300 to-amber-500 border border-amber-100/70 text-[9px] font-black text-amber-950 items-center justify-center leading-none shadow-sm">
              C
            </span>
            <span>{state.coins}</span>
          </div>

          <div
            className="flex items-center gap-1 px-2.5 py-1 rounded-full bg-sky-500/20 border border-sky-400/40 text-sky-200 text-xs font-extrabold"
            title={isVi ? 'Kim cương' : 'Diamonds'}
          >
            <span className="text-sm leading-none">💎</span>
            <span>{state.diamonds}</span>
          </div>

          <div
            className="hidden sm:flex items-center gap-1 px-2.5 py-1 rounded-full bg-violet-500/25 border border-violet-300/35 text-violet-100 text-xs font-extrabold"
            title={isVi ? 'Tổng Khiên Cambridge đạt được' : 'Total Shields'}
          >
            <Shield className="w-3.5 h-3.5 text-amber-300 fill-amber-300/40" />
            <span>{totalShields}</span>
          </div>

          <button
            type="button"
            onClick={onToggleSound}
            className="w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-white cursor-pointer"
            title={state.profile.soundEnabled ? 'Tắt âm thanh' : 'Bật âm thanh'}
            aria-label="Toggle sound"
          >
            {state.profile.soundEnabled ? <Volume2 className="w-4 h-4" /> : <VolumeX className="w-4 h-4 text-rose-300" />}
          </button>

          <button
            type="button"
            onClick={onToggleLang}
            className="px-2.5 py-1 rounded-full bg-white/10 hover:bg-white/20 text-xs font-extrabold text-white cursor-pointer"
            title="Đổi ngôn ngữ giao diện VI / EN"
          >
            {isVi ? 'VI' : 'EN'}
          </button>
        </div>
      </div>

      {/* Mobile clean 5-column nav grid — fits 390px with zero clipping! */}
      <nav className="lg:hidden mt-2 grid grid-cols-5 gap-1">
        {navItems.map((item) => {
          const active = route.name === item.id || (item.id === 'lobby' && route.name === 'map');
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => handleNav(item.route)}
              className={`px-1 py-1.5 rounded-2xl text-[10px] font-extrabold flex flex-col items-center justify-center gap-0.5 cursor-pointer transition-all ${
                active ? 'bg-white text-[#2B1B68] shadow' : 'glass-pill text-purple-100'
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
