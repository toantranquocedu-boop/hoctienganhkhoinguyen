import { useEffect, useState } from 'react';
import { Check, Gift, X } from 'lucide-react';
import type { AppRoute, AppState, Exam, ExamMode, GameId, ShopItem, VocabItem } from './types';
import { ALL_EXAMS, getExamById } from './data/exams-mock';
import { DAILY_QUESTS } from './data/worlds';
import { FLYERS_VOCAB } from './data/vocabulary';
import {
  addCustomVocabItem,
  getDefaultState,
  loadState,
  recordAttemptInState,
  recordGameResult,
  saveState,
} from './utils/storage';
import { buildAttemptRecord } from './utils/scoring';
import { sfx } from './utils/audio';

import { Starfield } from './components/Starfield';
import { TopHud } from './components/TopHud';
import { BottomDock } from './components/BottomDock';
import { ModeModal } from './components/ModeModal';
import { ShopModal } from './components/ShopModal';

import { LobbyPage } from './pages/LobbyPage';
import { RoadmapPage } from './pages/RoadmapPage';
import { ExamPage } from './pages/ExamPage';
import { ResultPage } from './pages/ResultPage';
import { PracticeHubPage } from './pages/PracticeHubPage';
import { GamesPage } from './pages/GamesPage';
import { NotebookPage } from './pages/NotebookPage';
import { ParentPage } from './pages/ParentPage';

export function App() {
  const [state, setState] = useState<AppState>(() => loadState());
  const [route, setRoute] = useState<AppRoute>({ name: 'lobby' });
  const [modeModalExam, setModeModalExam] = useState<Exam | null>(null);
  const [showShop, setShowShop] = useState(false);
  const [showQuests, setShowQuests] = useState(false);
  const [toast, setToast] = useState<string | null>(null);

  useEffect(() => {
    saveState(state);
  }, [state]);

  const showToast = (msg: string) => {
    setToast(msg);
    window.setTimeout(() => setToast(null), 2600);
  };

  const navigate = (next: AppRoute) => {
    setRoute(next);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const unclaimedQuests = DAILY_QUESTS.filter(
    (q) =>
      q.getValue(state.daily) >= q.target &&
      !state.daily.claimedQuestIds.includes(q.id)
  );

  const handleStartExam = (exam: Exam, mode: ExamMode, partIds: string[]) => {
    setModeModalExam(null);
    navigate({ name: 'exam', examId: exam.id, mode, partIds });
  };

  const handleSubmitExam = (
    exam: Exam,
    mode: ExamMode,
    partIds: string[],
    answers: Record<string, string>,
    durationSeconds: number
  ) => {
    const attempt = buildAttemptRecord(exam, mode, partIds, answers, durationSeconds);
    setState((prev) => recordAttemptInState(prev, attempt));
    navigate({ name: 'result', attemptId: attempt.id });
  };

  const handleBuyOrEquip = (item: ShopItem) => {
    setState((prev) => {
      if (item.type === 'hat') {
        if (prev.unlockedHatIds.includes(item.id)) {
          showToast(`Đã trang bị ${item.nameVi}!`);
          return { ...prev, profile: { ...prev.profile, activeHatId: item.id } };
        }
        if (prev.coins < item.priceCoins || prev.diamonds < item.priceDiamonds) return prev;
        showToast(`Đã mở khóa ${item.nameVi}! 🎉`);
        return {
          ...prev,
          coins: prev.coins - item.priceCoins,
          diamonds: prev.diamonds - item.priceDiamonds,
          unlockedHatIds: [...prev.unlockedHatIds, item.id],
          profile: { ...prev.profile, activeHatId: item.id },
        };
      } else {
        if (prev.unlockedThemeIds.includes(item.id)) {
          showToast(`Đã đổi sang ${item.nameVi}!`);
          return { ...prev, profile: { ...prev.profile, activeThemeId: item.id } };
        }
        if (prev.coins < item.priceCoins || prev.diamonds < item.priceDiamonds) return prev;
        showToast(`Đã mở khóa ${item.nameVi}! ✨`);
        return {
          ...prev,
          coins: prev.coins - item.priceCoins,
          diamonds: prev.diamonds - item.priceDiamonds,
          unlockedThemeIds: [...prev.unlockedThemeIds, item.id],
          profile: { ...prev.profile, activeThemeId: item.id },
        };
      }
    });
  };

  const handleClaimQuest = (questId: string, coins: number, diamonds: number) => {
    sfx.fanfare(state.profile.soundEnabled);
    setState((prev) => ({
      ...prev,
      coins: prev.coins + coins,
      diamonds: prev.diamonds + diamonds,
      daily: {
        ...prev.daily,
        claimedQuestIds: [...prev.daily.claimedQuestIds, questId],
      },
    }));
    showToast(`Nhận thưởng +${coins} Xu${diamonds > 0 ? ` +${diamonds} 💎` : ''}!`);
  };

  const handleSaveTipWord = (word: string, meaningVi: string, ipa?: string) => {
    const existing = FLYERS_VOCAB.find((v) => v.word.toLowerCase() === word.toLowerCase());
    if (existing) {
      setState((prev) => ({
        ...prev,
        savedVocabIds: Array.from(new Set([existing.id, ...prev.savedVocabIds])),
      }));
    } else {
      const custom: VocabItem = {
        id: `tip-${word.toLowerCase()}`,
        word,
        meaningVi,
        ipa: ipa || '',
        pos: 'word',
        topic: 'space',
        example: `Remember "${word}" (${meaningVi}) for Cambridge Flyers!`,
        exampleVi: 'Từ lưu từ bài làm.',
        emoji: '⭐',
        level: 'A2',
        isCustom: true,
      };
      setState((prev) =>
        prev.customVocab.some((c) => c.word.toLowerCase() === word.toLowerCase())
          ? prev
          : addCustomVocabItem(prev, custom)
      );
    }
    showToast(`Đã lưu “${word}” vào Sổ tay!`);
  };

  const handleLaunchWeakPart = (flyersPartTag: string) => {
    for (const exam of ALL_EXAMS) {
      const part = exam.parts.find((p) => p.flyersPartTag === flyersPartTag);
      if (part) {
        handleStartExam(exam, 'practice', [part.id]);
        return;
      }
    }
    navigate({ name: 'practice' });
  };

  // Fullscreen Exam Route (no lobby dock / top HUD!)
  if (route.name === 'exam') {
    const exam = getExamById(route.examId) || ALL_EXAMS[0];
    const partIds = route.partIds?.length ? route.partIds : exam.parts.map((p) => p.id);
    return (
      <ExamPage
        exam={exam}
        mode={route.mode}
        partIds={partIds}
        state={state}
        onExit={() => navigate({ name: 'map', worldId: exam.worldId })}
        onSubmit={(answers, duration) => handleSubmitExam(exam, route.mode, partIds, answers, duration)}
        onChangeTheme={(themeId) =>
          setState((prev) => ({ ...prev, profile: { ...prev.profile, activeThemeId: themeId } }))
        }
      />
    );
  }

  const activeAttempt =
    route.name === 'result' ? state.attempts.find((a) => a.id === route.attemptId) : undefined;

  return (
    <div className="min-h-screen relative">
      <Starfield />

      <TopHud
        state={state}
        route={route}
        onNavigate={navigate}
        onToggleSound={() =>
          setState((prev) => ({
            ...prev,
            profile: { ...prev.profile, soundEnabled: !prev.profile.soundEnabled },
          }))
        }
        onToggleLang={() =>
          setState((prev) => ({
            ...prev,
            profile: { ...prev.profile, language: prev.profile.language === 'vi' ? 'en' : 'vi' },
          }))
        }
      />

      {route.name === 'lobby' && (
        <LobbyPage
          state={state}
          onNavigate={navigate}
          onOpenQuests={() => setShowQuests(true)}
        />
      )}

      {route.name === 'map' && (
        <RoadmapPage
          worldId={route.worldId}
          state={state}
          onNavigate={navigate}
          onPickExam={(exam) => setModeModalExam(exam)}
        />
      )}

      {route.name === 'result' && activeAttempt && (
        <ResultPage
          attempt={activeAttempt}
          state={state}
          onNavigate={navigate}
          onSaveTipWord={handleSaveTipWord}
          onRetry={() => {
            const exam = getExamById(activeAttempt.examId);
            if (exam) {
              handleStartExam(exam, activeAttempt.mode, activeAttempt.partIds);
            }
          }}
        />
      )}

      {route.name === 'practice' && (
        <PracticeHubPage
          state={state}
          onStartPart={handleStartExam}
          onPickExam={(exam) => setModeModalExam(exam)}
        />
      )}

      {route.name === 'games' && (
        <GamesPage
          state={state}
          initialGame={route.initialGame}
          onFinishGame={(gameId: GameId, score: number, coinsEarned: number) => {
            setState((prev) => recordGameResult(prev, gameId, score, coinsEarned));
            showToast(`Tuyệt vời! Nhận +${coinsEarned} Xu!`);
          }}
        />
      )}

      {route.name === 'notebook' && (
        <NotebookPage
          state={state}
          onToggleSaved={(id) =>
            setState((prev) => ({
              ...prev,
              savedVocabIds: prev.savedVocabIds.includes(id)
                ? prev.savedVocabIds.filter((x) => x !== id)
                : [id, ...prev.savedVocabIds],
            }))
          }
          onToggleMastered={(id) => {
            sfx.correct(state.profile.soundEnabled);
            setState((prev) => {
              const already = prev.masteredVocabIds.includes(id);
              return {
                ...prev,
                masteredVocabIds: already
                  ? prev.masteredVocabIds.filter((x) => x !== id)
                  : [id, ...prev.masteredVocabIds],
                daily: {
                  ...prev.daily,
                  vocabReviewed: already ? prev.daily.vocabReviewed : prev.daily.vocabReviewed + 1,
                },
              };
            });
          }}
          onAddCustomWord={(item) => setState((prev) => addCustomVocabItem(prev, item))}
        />
      )}

      {route.name === 'parent' && (
        <ParentPage
          state={state}
          onNavigate={navigate}
          onUpdateProfile={(patch) =>
            setState((prev) => ({ ...prev, profile: { ...prev.profile, ...patch } }))
          }
          onImportState={(next) => {
            setState(next);
            showToast('Đã khôi phục dữ liệu!');
          }}
          onResetAll={() => {
            setState(getDefaultState());
            showToast('Đã đặt lại dữ liệu về mặc định.');
          }}
          onLaunchWeakPart={handleLaunchWeakPart}
        />
      )}

      <BottomDock
        state={state}
        onNavigate={navigate}
        onOpenShop={() => setShowShop(true)}
        onOpenQuests={() => setShowQuests(true)}
        onQuickStart={() => setModeModalExam(getExamById('movers-bridge-1') || ALL_EXAMS[0])}
        unclaimedQuestCount={unclaimedQuests.length}
      />

      {/* Mode Selection Modal */}
      {modeModalExam && (
        <ModeModal
          exam={modeModalExam}
          isVi={state.profile.language === 'vi'}
          onClose={() => setModeModalExam(null)}
          onStart={(mode, partIds) => handleStartExam(modeModalExam, mode, partIds)}
        />
      )}

      {/* Milo Shop Modal */}
      {showShop && (
        <ShopModal
          state={state}
          onClose={() => setShowShop(false)}
          onBuyOrEquip={handleBuyOrEquip}
        />
      )}

      {/* Daily Quests Modal */}
      {showQuests && (
        <div className="fixed inset-0 z-50 bg-[#0B0620]/75 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="w-full max-w-md rounded-[28px] bg-[#241655] border-2 border-white/20 overflow-hidden text-white shadow-2xl">
            <div className="px-5 py-4 bg-gradient-to-r from-[#EC4899] to-[#8B5CF6] flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Gift className="w-6 h-6 text-amber-200" />
                <h2 className="font-display text-xl font-extrabold">Nhiệm Vụ Hằng Ngày</h2>
              </div>
              <button type="button" onClick={() => setShowQuests(false)} className="cursor-pointer">
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="p-5 space-y-3">
              {DAILY_QUESTS.map((q) => {
                const val = Math.min(q.target, q.getValue(state.daily));
                const done = val >= q.target;
                const claimed = state.daily.claimedQuestIds.includes(q.id);
                const pct = Math.round((val / q.target) * 100);
                return (
                  <div
                    key={q.id}
                    className="rounded-2xl bg-white/8 border border-white/15 p-3.5 space-y-2"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <p className="text-sm font-extrabold">
                        {state.profile.language === 'vi' ? q.titleVi : q.titleEn}
                      </p>
                      <span className="text-xs font-black text-amber-300 shrink-0">
                        +{q.rewardCoins} Xu{q.rewardDiamonds > 0 ? ` +${q.rewardDiamonds}💎` : ''}
                      </span>
                    </div>
                    <div className="flex items-center gap-3">
                      <div className="flex-1 h-2.5 rounded-full bg-white/10 overflow-hidden">
                        <div
                          className="h-full rounded-full bg-gradient-to-r from-sky-400 to-emerald-400 transition-all"
                          style={{ width: `${pct}%` }}
                        />
                      </div>
                      <span className="text-xs font-black w-10 text-right">
                        {val}/{q.target}
                      </span>
                    </div>
                    {claimed ? (
                      <div className="text-xs font-extrabold text-emerald-300 flex items-center gap-1">
                        <Check className="w-4 h-4" /> Đã nhận thưởng
                      </div>
                    ) : done ? (
                      <button
                        type="button"
                        onClick={() => handleClaimQuest(q.id, q.rewardCoins, q.rewardDiamonds)}
                        className="w-full btn-3d btn-3d-gold py-1.5 rounded-xl text-xs font-extrabold cursor-pointer"
                      >
                        Nhận thưởng ngay!
                      </button>
                    ) : null}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {/* Toast Feedback */}
      {toast && (
        <div className="fixed top-20 left-1/2 -translate-x-1/2 z-50 px-5 py-2.5 rounded-full bg-emerald-500 text-white font-display font-extrabold text-sm shadow-2xl border-2 border-white/40">
          {toast}
        </div>
      )}
    </div>
  );
}

export default App;
