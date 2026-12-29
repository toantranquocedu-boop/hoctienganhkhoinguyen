import React, { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, Play, Shield, Sparkles, X } from 'lucide-react';
import type { AppRoute, AppState } from '../types';
import { WORLDS } from '../data/worlds';
import { getExamsByWorld } from '../data/exams-mock';
import { getBestShieldsByExam } from '../utils/storage';
import { PlanetArt } from '../components/PlanetArt';
import { sfx } from '../utils/audio';

interface LobbyPageProps {
  state: AppState;
  onNavigate: (route: AppRoute) => void;
  onOpenQuests: () => void;
}

export const LobbyPage: React.FC<LobbyPageProps> = ({ state, onNavigate, onOpenQuests }) => {
  const isVi = state.profile.language === 'vi';
  const [activeIndex, setActiveIndex] = useState(0); // Start on Flyers Listening
  const [showBanner, setShowBanner] = useState(true);
  const bestShields = getBestShieldsByExam(state.attempts);

  const prev = () => {
    sfx.click(state.profile.soundEnabled);
    setActiveIndex((i) => (i - 1 + WORLDS.length) % WORLDS.length);
  };

  const next = () => {
    sfx.click(state.profile.soundEnabled);
    setActiveIndex((i) => (i + 1) % WORLDS.length);
  };

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'ArrowLeft') prev();
      if (e.key === 'ArrowRight') next();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  });

  const activeWorld = WORLDS[activeIndex];
  const prevWorld = WORLDS[(activeIndex - 1 + WORLDS.length) % WORLDS.length];
  const nextWorld = WORLDS[(activeIndex + 1) % WORLDS.length];

  const worldExams = getExamsByWorld(activeWorld.id);
  const worldShieldsEarned = worldExams.reduce((sum, ex) => sum + (bestShields[ex.id] || 0), 0);
  const worldShieldsMax = Math.max(5, worldExams.length * 5);

  const goalPct = Math.min(100, Math.round((state.daily.minutesStudied / Math.max(1, state.profile.dailyGoalMinutes)) * 100));

  return (
    <main className="max-w-7xl mx-auto px-4 pt-2 pb-40 sm:pb-36 flex flex-col items-center">
      {/* Slim Welcome / Daily Goal Banner (wraps cleanly on mobile) */}
      {showBanner && (
        <div className="w-full max-w-2xl mb-2.5 rounded-2xl bg-[#FFF8E7] text-[#2A1B4E] px-4 py-2 shadow-xl border-2 border-amber-200 flex flex-wrap sm:flex-nowrap items-center justify-between gap-2">
          <div className="flex items-center gap-2 min-w-0 flex-1">
            <Sparkles className="w-4 h-4 text-amber-500 shrink-0" />
            <div className="text-xs sm:text-sm font-bold leading-snug">
              {isVi
                ? `Xin chào ${state.profile.childName}! Hôm nay: ${state.daily.minutesStudied}/${state.profile.dailyGoalMinutes} phút (${goalPct}%).`
                : `Welcome ${state.profile.childName}! Today: ${state.daily.minutesStudied}/${state.profile.dailyGoalMinutes} min (${goalPct}%).`}
            </div>
          </div>
          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={onOpenQuests}
              className="px-2.5 py-1 rounded-full bg-amber-400 hover:bg-amber-300 text-[#3A1F00] text-xs font-extrabold cursor-pointer"
            >
              {isVi ? 'Nhiệm vụ' : 'Quests'}
            </button>
            <button
              type="button"
              onClick={() => setShowBanner(false)}
              className="text-slate-400 hover:text-slate-700 cursor-pointer"
              aria-label="Ẩn thông báo"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}

      {/* Headline */}
      <div className="text-center mb-2">
        <span className="inline-block px-3 py-1 rounded-full bg-white/10 border border-white/20 text-sky-200 text-xs font-extrabold tracking-wide mb-1.5">
          {isVi ? 'DẢI NGÂN HÀ LUYỆN THI CAMBRIDGE A2 FLYERS' : 'CAMBRIDGE A2 FLYERS GALAXY'}
        </span>
        <h1 className="font-display text-3xl sm:text-5xl font-extrabold text-white drop-shadow-[0_4px_16px_rgba(0,0,0,0.45)]">
          {isVi ? activeWorld.nameVi : activeWorld.nameEn}
        </h1>
      </div>

      {/* Interactive 3D-feel Planet Carousel */}
      <section className="relative w-full max-w-5xl flex items-center justify-center py-2 sm:py-3 select-none">
        <button
          type="button"
          onClick={prev}
          className="z-10 w-11 h-11 sm:w-14 sm:h-14 rounded-full glass-pill flex items-center justify-center text-white hover:scale-110 active:scale-95 transition-transform cursor-pointer shrink-0"
          aria-label="Hành tinh trước"
        >
          <ChevronLeft className="w-6 h-6 sm:w-7 sm:h-7" />
        </button>

        {/* Left Preview Planet */}
        <button
          type="button"
          onClick={prev}
          className="hidden md:flex flex-col items-center opacity-55 hover:opacity-85 scale-75 -mr-6 transition-all cursor-pointer shrink-0"
        >
          <PlanetArt worldId={prevWorld.id} size={132} />
          <span className="mt-1 font-display font-bold text-sm text-purple-100">
            {isVi ? prevWorld.nameVi : prevWorld.nameEn}
          </span>
        </button>

        {/* Active Center Planet with 3D holographic pedestal */}
        <div className="relative flex flex-col items-center mx-2 sm:mx-8">
          <div
            className="absolute w-64 h-64 sm:w-80 sm:h-80 rounded-full blur-3xl opacity-55 pointer-events-none animate-pulse-ring"
            style={{ background: activeWorld.glowColor }}
          />
          <button
            type="button"
            onClick={() => {
              sfx.click(state.profile.soundEnabled);
              onNavigate({ name: 'map', worldId: activeWorld.id });
            }}
            className="relative group cursor-pointer animate-float-orb focus:outline-none"
          >
            <PlanetArt worldId={activeWorld.id} size={196} />
            <span
              className="absolute -bottom-1 left-1/2 -translate-x-1/2 px-3.5 py-0.5 rounded-full text-[11px] font-black shadow-xl border border-white/50 whitespace-nowrap"
              style={{ background: activeWorld.accentColor, color: '#0F172A' }}
            >
              {activeWorld.cefr} • {activeWorld.badgeText}
            </span>
          </button>
          {/* Subtle glowing 3D orbital shadow disc underneath */}
          <div
            className="w-36 h-4 rounded-full blur-md opacity-45 mt-3 pointer-events-none"
            style={{ background: activeWorld.glowColor }}
          />
        </div>

        {/* Right Preview Planet */}
        <button
          type="button"
          onClick={next}
          className="hidden md:flex flex-col items-center opacity-55 hover:opacity-85 scale-75 -ml-6 transition-all cursor-pointer shrink-0"
        >
          <PlanetArt worldId={nextWorld.id} size={132} />
          <span className="mt-1 font-display font-bold text-sm text-purple-100">
            {isVi ? nextWorld.nameVi : nextWorld.nameEn}
          </span>
        </button>

        <button
          type="button"
          onClick={next}
          className="z-10 w-11 h-11 sm:w-14 sm:h-14 rounded-full glass-pill flex items-center justify-center text-white hover:scale-110 active:scale-95 transition-transform cursor-pointer shrink-0"
          aria-label="Hành tinh tiếp theo"
        >
          <ChevronRight className="w-6 h-6 sm:w-7 sm:h-7" />
        </button>
      </section>

      {/* Active Planet Details + Main CTA */}
      <div className="w-full max-w-xl text-center space-y-4">
        <p className="text-sm sm:text-base text-purple-100/95 font-semibold max-w-md mx-auto">
          {isVi ? activeWorld.descriptionVi : activeWorld.descriptionEn}
        </p>

        <div className="flex items-center justify-center gap-3 text-xs font-extrabold">
          <span className="px-3 py-1 rounded-full bg-white/10 border border-white/15 text-amber-200 flex items-center gap-1.5">
            <Shield className="w-3.5 h-3.5 fill-amber-300 text-amber-300" />
            {worldShieldsEarned}/{worldShieldsMax} {isVi ? 'Khiên' : 'Shields'}
          </span>
          <span className="px-3 py-1 rounded-full bg-white/10 border border-white/15 text-sky-200">
            {worldExams.length} {isVi ? 'đề luyện tập' : 'challenges'}
          </span>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-3 pt-1">
          <button
            type="button"
            onClick={() => {
              sfx.click(state.profile.soundEnabled);
              onNavigate({ name: 'map', worldId: activeWorld.id });
            }}
            className="btn-3d btn-3d-gold px-8 py-3.5 rounded-full font-display font-extrabold text-lg flex items-center gap-2 cursor-pointer"
          >
            <Play className="w-5 h-5 fill-current" />
            {isVi ? 'Vào hành tinh này' : 'Enter Planet'}
          </button>

          <button
            type="button"
            onClick={() => {
              sfx.click(state.profile.soundEnabled);
              onNavigate({ name: 'games' });
            }}
            className="btn-3d btn-3d-violet px-5 py-3.5 rounded-full font-display font-extrabold text-base cursor-pointer"
          >
            🎮 {isVi ? 'Chơi game từ vựng' : 'Vocab Games'}
          </button>
        </div>

        {/* Dot selector for all 6 planets */}
        <div className="flex flex-wrap items-center justify-center gap-2 pt-3">
          {WORLDS.map((w, idx) => (
            <button
              key={w.id}
              type="button"
              onClick={() => {
                sfx.click(state.profile.soundEnabled);
                setActiveIndex(idx);
              }}
              className={`px-3 py-1 rounded-full text-xs font-extrabold transition-all cursor-pointer ${
                idx === activeIndex
                  ? 'bg-white text-[#2B1B68] shadow-md scale-105'
                  : 'bg-white/10 text-purple-100 hover:bg-white/20'
              }`}
            >
              {isVi ? w.nameVi : w.nameEn}
            </button>
          ))}
        </div>
      </div>
    </main>
  );
};
