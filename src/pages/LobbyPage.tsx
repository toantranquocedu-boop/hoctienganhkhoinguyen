import React, { useEffect, useState } from 'react';
import {
  BookOpen,
  BookOpenCheck,
  CalendarDays,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Circle,
  Clock,
  Gamepad2,
  Gift,
  Mic,
  Play,
  Shield,
  X,
} from 'lucide-react';
import type { AppRoute, AppState } from '../types';
import { WORLDS } from '../data/worlds';
import { STUDY_PLAN_30 } from '../data/studyPlan';
import { VOCAB_TOPICS } from '../data/vocabulary';
import { getExamsByWorld } from '../data/exams-mock';
import { getBestShieldsByExam } from '../utils/storage';
import { PlanetArt } from '../components/PlanetArt';
import { Mascot } from '../components/Mascot';
import { WeeklyMissionsPanel } from '../components/WeeklyMissionsPanel';
import { sfx } from '../utils/audio';

interface LobbyPageProps {
  state: AppState;
  onNavigate: (route: AppRoute) => void;
  onOpenQuests: () => void;
  onTogglePlanDay: (day: number) => void;
  onStartPlanExam: (examId: string, partIds?: string[]) => void;
  onClaimWeeklyMission: (missionId: string, coins: number, diamonds: number) => void;
  onOpenExamDay: () => void;
}

export const LobbyPage: React.FC<LobbyPageProps> = ({
  state,
  onNavigate,
  onOpenQuests,
  onTogglePlanDay,
  onStartPlanExam,
  onClaimWeeklyMission,
  onOpenExamDay,
}) => {
  const isVi = state.profile.language === 'vi';
  const [activeIndex, setActiveIndex] = useState(0);
  const [showPlanModal, setShowPlanModal] = useState(false);
  const bestShields = getBestShieldsByExam(state.attempts);
  const completedDays = state.completedPlanDays || [];
  const currentPlanDay =
    STUDY_PLAN_30.find((d) => !completedDays.includes(d.day)) || STUDY_PLAN_30[STUDY_PLAN_30.length - 1];
  const isCurrentDayDone = completedDays.includes(currentPlanDay.day);
  const planPct = Math.round((completedDays.length / STUDY_PLAN_30.length) * 100);
  const currentTopicMeta = VOCAB_TOPICS.find((t) => t.id === currentPlanDay.vocabTopic);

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
  const worldExams = getExamsByWorld(activeWorld.id);
  const worldShieldsEarned = worldExams.reduce((sum, ex) => sum + (bestShields[ex.id] || 0), 0);
  const worldShieldsMax = Math.max(5, worldExams.length * 5);
  const worldProgressPct = Math.min(
    100,
    Math.round((worldShieldsEarned / Math.max(1, worldShieldsMax)) * 100)
  );

  const goalPct = Math.min(
    100,
    Math.round((state.daily.minutesStudied / Math.max(1, state.profile.dailyGoalMinutes)) * 100)
  );

  return (
    <main className="max-w-7xl mx-auto px-4 sm:px-6 pt-4 pb-28 space-y-5">
      {/* Compact Welcome & Daily Goal Header Strip */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-white/10 pb-3.5">
        <div className="flex items-center gap-3.5">
          <Mascot mood="happy" hatId={state.profile.activeHatId} size={52} />
          <div>
            <p className="text-xs font-bold text-sky-300 tracking-wide">
              {isVi ? 'Phòng thi ảo Cambridge A2 Flyers' : 'Cambridge A2 Flyers Virtual Studio'}
            </p>
            <h1 className="font-display text-2xl sm:text-3xl font-extrabold text-white leading-tight">
              {isVi
                ? `Chào ${state.profile.childName}, hôm nay khám phá hành tinh nào?`
                : `Welcome back, ${state.profile.childName} — choose your world`}
            </h1>
          </div>
        </div>

        <div className="flex items-center gap-4 shrink-0">
          <div className="min-w-[168px]">
            <div className="flex items-center justify-between text-xs font-bold text-slate-300 mb-1.5 tabular-nums">
              <span>{isVi ? 'Mục tiêu hôm nay' : 'Daily goal'}</span>
              <span className="text-amber-300">
                {state.daily.minutesStudied}/{state.profile.dailyGoalMinutes}{' '}
                {isVi ? 'phút' : 'min'}
              </span>
            </div>
            <div className="h-2 rounded-full bg-white/10 overflow-hidden">
              <div
                className="h-full rounded-full bg-gradient-to-r from-amber-400 to-emerald-400 transition-all duration-300"
                style={{ width: `${Math.max(4, goalPct)}%` }}
              />
            </div>
          </div>

          <button
            type="button"
            onClick={onOpenQuests}
            className="px-3.5 py-2 rounded-xl bg-white/8 hover:bg-white/14 border border-white/12 text-xs font-extrabold text-amber-200 flex items-center gap-1.5 transition-colors cursor-pointer whitespace-nowrap"
          >
            <Gift className="w-4 h-4 text-amber-400" />
            <span>{isVi ? 'Nhiệm vụ' : 'Quests'}</span>
          </button>
        </div>
      </div>

      {/* Dominant Hero Stage: 2-Column Illustrated Showcase */}
      <section
        aria-label="Hành tinh đang chọn"
        className="glass-panel rounded-[28px] overflow-hidden grid grid-cols-1 lg:grid-cols-12 items-stretch"
      >
        {/* Left: Full-bleed Storybook Diorama Artwork */}
        <div className="lg:col-span-7 relative min-h-[240px] sm:min-h-[300px] lg:h-[360px] overflow-hidden group">
          <button
            type="button"
            onClick={() => {
              sfx.click(state.profile.soundEnabled);
              onNavigate({ name: 'map', worldId: activeWorld.id });
            }}
            className="block w-full h-full text-left cursor-pointer focus:outline-none"
            aria-label={isVi ? `Mở ${activeWorld.nameVi}` : `Open ${activeWorld.nameEn}`}
          >
            <PlanetArt
              worldId={activeWorld.id}
              variant="scene"
              className="group-hover:scale-[1.03] transition-transform duration-700 ease-out"
            />
          </button>

          {/* Measured scrim for edge depth & clean carousel controls */}
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#090E1E]/85 via-transparent to-[#090E1E]/25" />

          {/* Carousel Prev / Next Overlay Controls */}
          <div className="absolute inset-x-4 bottom-4 flex items-center justify-between gap-3">
            <div className="text-xs font-bold text-slate-200 flex items-center gap-2">
              <span style={{ color: activeWorld.accentColor }} className="font-extrabold">
                {activeWorld.cefr}
              </span>
              <span aria-hidden="true" className="text-white/35">
                ·
              </span>
              <span>{activeWorld.badgeText}</span>
              <span aria-hidden="true" className="text-white/35">
                ·
              </span>
              <span className="tabular-nums">
                {activeIndex + 1} / {WORLDS.length}
              </span>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={prev}
                className="w-10 h-10 rounded-xl bg-[#090E1E]/75 hover:bg-[#090E1E]/95 border border-white/15 backdrop-blur-md flex items-center justify-center text-white transition-colors cursor-pointer"
                aria-label="Hành tinh trước"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button
                type="button"
                onClick={next}
                className="w-10 h-10 rounded-xl bg-[#090E1E]/75 hover:bg-[#090E1E]/95 border border-white/15 backdrop-blur-md flex items-center justify-center text-white transition-colors cursor-pointer"
                aria-label="Hành tinh tiếp theo"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>

        {/* Right: Clear Hierarchy, Progress & Primary CTA */}
        <div className="lg:col-span-5 p-5 sm:p-6 flex flex-col justify-between gap-4 bg-gradient-to-b from-[#121B36]/90 to-[#0E162C]/95">
          <div className="space-y-3">
            <div className="flex items-center gap-2 text-xs font-bold text-slate-400">
              <span style={{ color: activeWorld.accentColor }} className="font-extrabold">
                {activeWorld.planetLabel}
              </span>
              <span aria-hidden="true">·</span>
              <span>
                {worldExams.length} {isVi ? 'đề luyện tập' : 'exam sets'}
              </span>
            </div>

            <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-white leading-tight">
              {isVi ? activeWorld.nameVi : activeWorld.nameEn}
            </h2>

            <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
              {isVi ? activeWorld.descriptionVi : activeWorld.descriptionEn}
            </p>

            {/* Shield Progress Block */}
            <div className="pt-3 border-t border-white/10 space-y-2.5">
              <div className="flex items-center justify-between text-xs font-bold">
                <span className="text-slate-300 flex items-center gap-1.5">
                  <Shield className="w-4 h-4 text-amber-400 fill-amber-400/25" />
                  {isVi ? 'Khiên Cambridge đã chinh phục' : 'Cambridge Shields earned'}
                </span>
                <span className="text-amber-300 font-extrabold tabular-nums">
                  {worldShieldsEarned} / {worldShieldsMax}
                </span>
              </div>
              <div className="h-2.5 rounded-full bg-white/8 overflow-hidden">
                <div
                  className="h-full rounded-full transition-all duration-300"
                  style={{
                    width: `${Math.max(4, worldProgressPct)}%`,
                    background: activeWorld.accentColor,
                  }}
                />
              </div>
            </div>
          </div>

          {/* One Clear Primary CTA + Quiet Secondary Link */}
          <div className="space-y-3 pt-2">
            <button
              type="button"
              onClick={() => {
                sfx.click(state.profile.soundEnabled);
                onNavigate({ name: 'map', worldId: activeWorld.id });
              }}
              className="w-full btn-3d btn-3d-gold py-3.5 px-6 rounded-2xl font-display font-extrabold text-lg flex items-center justify-center gap-2 cursor-pointer"
            >
              <Play className="w-5 h-5 fill-current" />
              <span>{isVi ? 'Vào hành tinh này' : 'Enter World'}</span>
            </button>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              <button
                type="button"
                onClick={() => {
                  sfx.click(state.profile.soundEnabled);
                  onNavigate({ name: 'games' });
                }}
                className="w-full py-2.5 px-3 rounded-xl bg-white/6 hover:bg-white/12 border border-white/10 text-slate-200 hover:text-white text-xs sm:text-sm font-bold flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
              >
                <Gamepad2 className="w-4 h-4 text-sky-300 shrink-0" />
                <span className="truncate">{isVi ? 'Mini-Game từ vựng' : 'Vocab Games'}</span>
              </button>
              <button
                type="button"
                onClick={() => {
                  sfx.click(state.profile.soundEnabled);
                  onNavigate({ name: 'grammar' });
                }}
                className="w-full py-2.5 px-3 rounded-xl bg-emerald-500/12 hover:bg-emerald-500/20 border border-emerald-400/30 text-emerald-100 hover:text-white text-xs sm:text-sm font-bold flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
              >
                <BookOpenCheck className="w-4 h-4 text-emerald-300 shrink-0" />
                <span className="truncate">{isVi ? 'Ngữ pháp A2 (72 câu)' : 'A2 Grammar (72)'}</span>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Automated 30-Day Daily Study Plan (15–20 min/day) */}
      <section className="glass-panel rounded-[26px] p-5 border border-sky-400/20">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div className="space-y-2 min-w-0 flex-1">
            <div className="flex flex-wrap items-center gap-2 text-xs font-extrabold">
              <span className="inline-flex items-center gap-1.5 text-sky-300">
                <CalendarDays className="w-4 h-4" />
                {isVi ? `Lộ trình 30 ngày · Ngày ${currentPlanDay.day}/30` : `30-Day Plan · Day ${currentPlanDay.day}/30`}
              </span>
              <span className="text-white/25">•</span>
              <span className="inline-flex items-center gap-1 text-amber-300 tabular-nums">
                <Clock className="w-3.5 h-3.5" />
                {currentPlanDay.minutes} {isVi ? 'phút/ngày' : 'min/day'}
              </span>
              <span className="text-white/25">•</span>
              <span className="text-emerald-300 tabular-nums">
                {completedDays.length}/30 {isVi ? 'ngày hoàn thành' : 'days done'} ({planPct}%)
              </span>
            </div>

            <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
              <h2 className="font-display text-xl sm:text-2xl font-extrabold text-white">
                {isVi ? currentPlanDay.titleVi : currentPlanDay.titleEn}
              </h2>
            </div>

            <p className="text-xs sm:text-sm text-slate-300">
              {isVi ? 'Mẹo phát âm hôm nay: ' : 'Pronunciation focus: '}
              <span className="text-sky-200 font-semibold">{currentPlanDay.pronunciationTipVi}</span>
            </p>

            {/* Thin progress bar */}
            <div className="h-1.5 max-w-md rounded-full bg-white/10 overflow-hidden">
              <div
                className="h-full rounded-full bg-gradient-to-r from-sky-400 via-amber-400 to-emerald-400 transition-all duration-300"
                style={{ width: `${Math.max(3, planPct)}%` }}
              />
            </div>

            {/* 3 Quick Action Chips */}
            <div className="flex flex-wrap items-center gap-2 pt-1">
              <button
                type="button"
                onClick={() => {
                  sfx.click(state.profile.soundEnabled);
                  onStartPlanExam(currentPlanDay.examId, currentPlanDay.partIds);
                }}
                className="btn-3d btn-3d-gold px-3.5 py-2 rounded-xl text-xs font-extrabold flex items-center gap-1.5 cursor-pointer whitespace-nowrap shrink-0"
              >
                <Play className="w-3.5 h-3.5 fill-current" />
                {isVi ? currentPlanDay.taskLabelVi : currentPlanDay.taskLabelEn}
              </button>

              <button
                type="button"
                onClick={() => {
                  sfx.click(state.profile.soundEnabled);
                  onNavigate({ name: 'pronunciation' });
                }}
                className="px-3 py-2 rounded-xl bg-white/8 hover:bg-white/14 border border-white/12 text-xs font-bold text-sky-200 flex items-center gap-1.5 cursor-pointer whitespace-nowrap shrink-0 transition-colors"
              >
                <Mic className="w-3.5 h-3.5" />
                {isVi ? 'Luyện Phát âm' : 'Pronunciation'}
              </button>

              <button
                type="button"
                onClick={() => {
                  sfx.click(state.profile.soundEnabled);
                  onNavigate({ name: 'notebook', initialFilter: currentPlanDay.vocabTopic });
                }}
                className="px-3 py-2 rounded-xl bg-white/8 hover:bg-white/14 border border-white/12 text-xs font-bold text-emerald-200 flex items-center gap-1.5 cursor-pointer whitespace-nowrap shrink-0 transition-colors"
              >
                <BookOpen className="w-3.5 h-3.5" />
                {isVi
                  ? `Ôn ${currentPlanDay.vocabTargetCount} từ ${currentTopicMeta?.labelVi.split('&')[0].trim() || ''}`
                  : `${currentPlanDay.vocabTargetCount} ${currentPlanDay.vocabTopic} words`}
              </button>
            </div>
          </div>

          <div className="flex sm:flex-col items-stretch gap-2 shrink-0">
            <button
              type="button"
              onClick={() => onTogglePlanDay(currentPlanDay.day)}
              className={`px-4 py-2.5 rounded-xl text-xs font-extrabold flex items-center justify-center gap-1.5 cursor-pointer whitespace-nowrap shrink-0 transition-colors border ${
                isCurrentDayDone
                  ? 'bg-emerald-500/20 border-emerald-400/50 text-emerald-200 hover:bg-emerald-500/30'
                  : 'bg-white/8 border-white/15 text-white hover:bg-emerald-500/20 hover:border-emerald-400/40'
              }`}
            >
              {isCurrentDayDone ? <CheckCircle2 className="w-4 h-4" /> : <Circle className="w-4 h-4" />}
              {isCurrentDayDone
                ? isVi
                  ? `Đã xong Ngày ${currentPlanDay.day}`
                  : `Day ${currentPlanDay.day} Done`
                : isVi
                ? `Đánh dấu xong (+30 Xu)`
                : `Mark Complete (+30)`}
            </button>

            <button
              type="button"
              onClick={() => {
                sfx.click(state.profile.soundEnabled);
                setShowPlanModal(true);
              }}
              className="px-4 py-2 rounded-xl bg-transparent hover:bg-white/8 border border-white/10 text-xs font-bold text-slate-300 hover:text-white cursor-pointer whitespace-nowrap shrink-0 transition-colors"
            >
              {isVi ? 'Xem cả 30 ngày' : 'View all 30 days'}
            </button>
          </div>
        </div>
      </section>

      {/* Progress Map & Weekly Xu Missions */}
      <WeeklyMissionsPanel
        state={state}
        onClaimWeeklyMission={onClaimWeeklyMission}
        onOpenExamDay={onOpenExamDay}
      />

      {/* All 6 Worlds Visual Atlas Grid */}
      <section className="space-y-4">
        <div className="flex items-baseline justify-between gap-4">
          <h2 className="font-display text-xl sm:text-2xl font-extrabold text-white">
            {isVi ? 'Bản đồ 6 hành tinh luyện thi' : 'All 6 Study Worlds'}
          </h2>
          <span className="text-xs font-bold text-slate-400 hidden sm:inline">
            {isVi ? 'Chọn hành tinh để xem nhanh hoặc nhấp đúp để vào' : 'Select a world to preview'}
          </span>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3.5">
          {WORLDS.map((w, idx) => {
            const active = idx === activeIndex;
            const wExams = getExamsByWorld(w.id);
            const wEarned = wExams.reduce((sum, ex) => sum + (bestShields[ex.id] || 0), 0);
            const wMax = Math.max(5, wExams.length * 5);

            return (
              <button
                key={w.id}
                type="button"
                onClick={() => {
                  sfx.click(state.profile.soundEnabled);
                  if (active) {
                    onNavigate({ name: 'map', worldId: w.id });
                  } else {
                    setActiveIndex(idx);
                  }
                }}
                className={`group text-left rounded-2xl overflow-hidden transition-all duration-200 cursor-pointer border ${
                  active
                    ? 'bg-[#162244] border-amber-400/80 shadow-[0_12px_28px_rgba(245,158,11,0.18)] -translate-y-0.5'
                    : 'bg-[#111933]/80 border-white/10 hover:border-white/25 hover:-translate-y-0.5'
                }`}
              >
                <div className="h-[88px] w-full overflow-hidden relative">
                  <PlanetArt
                    worldId={w.id}
                    variant="scene"
                    className="group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0D152B] via-transparent to-transparent opacity-80" />
                </div>

                <div className="px-3 py-2.5 space-y-0.5">
                  <p className="font-display font-extrabold text-sm text-white leading-snug truncate">
                    {isVi ? w.nameVi : w.nameEn}
                  </p>
                  <div className="flex items-center justify-between text-[11px] font-bold text-slate-400 tabular-nums">
                    <span>{w.cefr}</span>
                    <span className="inline-flex items-center gap-1 text-amber-300/90">
                      <Shield className="w-3 h-3 fill-amber-400/30 text-amber-400" />
                      {wEarned}/{wMax}
                    </span>
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </section>

      {/* 30-Day Full Study Plan Modal */}
      {showPlanModal && (
        <div className="fixed inset-0 z-50 bg-[#050814]/82 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="w-full max-w-3xl max-h-[86vh] rounded-[28px] bg-[#111A33] border border-slate-700/80 overflow-hidden text-white shadow-2xl flex flex-col">
            <div className="px-5 py-4 bg-[#172242] border-b border-white/10 flex items-center justify-between gap-3">
              <div>
                <h2 className="font-display text-xl sm:text-2xl font-extrabold flex items-center gap-2">
                  <CalendarDays className="w-5 h-5 text-sky-300" />
                  {isVi ? 'Lộ trình 30 Ngày Chinh Phục A2 Flyers' : '30-Day A2 Flyers Study Plan'}
                </h2>
                <p className="text-xs text-slate-300 mt-0.5 tabular-nums">
                  {isVi
                    ? `15–20 phút mỗi ngày • Đã hoàn thành ${completedDays.length}/30 ngày (${planPct}%)`
                    : `15–20 min/day • ${completedDays.length}/30 days completed (${planPct}%)`}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setShowPlanModal(false)}
                className="w-9 h-9 rounded-xl bg-white/8 hover:bg-white/15 flex items-center justify-center cursor-pointer"
                aria-label="Đóng"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-5 overflow-y-auto space-y-5">
              {[1, 2, 3, 4].map((week) => {
                const days = STUDY_PLAN_30.filter((d) => d.week === week);
                const weekLabels: Record<number, string> = {
                  1: isVi ? 'Tuần 1 · Khởi động nền tảng & Nghe căn bản' : 'Week 1 · Warm-Up & Core Listening',
                  2: isVi ? 'Tuần 2 · Bứt tốc Đọc–Viết & Ngữ pháp A2' : 'Week 2 · R&W & A2 Grammar',
                  3: isVi ? 'Tuần 3 · Nâng cao kỹ năng & Phản xạ nhanh' : 'Week 3 · Skills & Speed',
                  4: isVi ? 'Tuần 4 · Tổng lực về đích & Đề chuẩn Cambridge' : 'Week 4 · Final Mock Sprint',
                };
                return (
                  <div key={week} className="space-y-2.5">
                    <h3 className="font-display text-sm font-extrabold text-amber-300 uppercase tracking-wide">
                      {weekLabels[week]}
                    </h3>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                      {days.map((d) => {
                        const done = completedDays.includes(d.day);
                        const isNext = d.day === currentPlanDay.day && !done;
                        return (
                          <div
                            key={d.day}
                            className={`rounded-2xl p-3.5 border transition-colors flex flex-col justify-between gap-2.5 ${
                              done
                                ? 'bg-emerald-500/12 border-emerald-400/40'
                                : isNext
                                ? 'bg-sky-500/12 border-sky-400/50'
                                : 'bg-white/[0.03] border-white/10'
                            }`}
                          >
                            <div className="space-y-1">
                              <div className="flex items-center justify-between gap-2">
                                <span className="text-[11px] font-black text-slate-300 tabular-nums">
                                  {isVi ? `Ngày ${d.day}` : `Day ${d.day}`} · {d.minutes} {isVi ? 'phút' : 'min'}
                                </span>
                                <button
                                  type="button"
                                  onClick={() => onTogglePlanDay(d.day)}
                                  className={`cursor-pointer transition-colors ${
                                    done ? 'text-emerald-300' : 'text-slate-400 hover:text-emerald-300'
                                  }`}
                                  title={done ? 'Bỏ đánh dấu' : 'Đánh dấu hoàn thành'}
                                >
                                  {done ? <CheckCircle2 className="w-5 h-5" /> : <Circle className="w-5 h-5" />}
                                </button>
                              </div>
                              <p className="font-display font-extrabold text-sm text-white leading-snug">
                                {isVi ? d.titleVi : d.titleEn}
                              </p>
                              <p className="text-[11px] text-sky-200/90 leading-snug">
                                {d.pronunciationTipVi}
                              </p>
                            </div>
                            <div className="flex items-center gap-2">
                              <button
                                type="button"
                                onClick={() => {
                                  setShowPlanModal(false);
                                  onStartPlanExam(d.examId, d.partIds);
                                }}
                                className="flex-1 px-2.5 py-1.5 rounded-lg bg-amber-400/90 hover:bg-amber-400 text-amber-950 text-[11px] font-extrabold cursor-pointer truncate"
                              >
                                ▶ {isVi ? d.taskLabelVi : d.taskLabelEn}
                              </button>
                              <button
                                type="button"
                                onClick={() => {
                                  setShowPlanModal(false);
                                  onNavigate({ name: 'notebook', initialFilter: d.vocabTopic });
                                }}
                                className="px-2.5 py-1.5 rounded-lg bg-white/10 hover:bg-white/18 text-[11px] font-bold text-slate-100 cursor-pointer whitespace-nowrap"
                              >
                                {d.vocabTargetCount} {isVi ? 'từ' : 'w'}
                              </button>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      )}
    </main>
  );
};
