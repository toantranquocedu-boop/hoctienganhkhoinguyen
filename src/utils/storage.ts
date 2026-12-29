import type { AppState, AttemptRecord, DailyProgress, GameId, VocabItem } from '../types';

const STORAGE_KEY = 'flyers_quest_state_v1';

export function getTodayKey(): string {
  const d = new Date();
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
}

function getYesterdayKey(): string {
  const d = new Date();
  d.setDate(d.getDate() - 1);
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
}

export function createEmptyDaily(): DailyProgress {
  return {
    date: getTodayKey(),
    questionsAnswered: 0,
    minutesStudied: 0,
    listeningDone: 0,
    gamesPlayed: 0,
    vocabReviewed: 0,
    claimedQuestIds: [],
  };
}

export function getDefaultState(): AppState {
  return {
    profile: {
      childName: 'Siêu Nhân Nhí',
      dailyGoalMinutes: 20,
      audioRate: 0.92,
      parentPin: '',
      soundEnabled: true,
      language: 'vi',
      activeThemeId: 'cosmos',
      activeHatId: 'none',
    },
    coins: 120,
    diamonds: 5,
    streakDays: 1,
    lastStudyDate: getTodayKey(),
    unlockedThemeIds: ['cosmos', 'classic', 'ocean'],
    unlockedHatIds: ['none', 'star-pin'],
    attempts: [],
    savedVocabIds: ['v-astronaut', 'v-environment', 'v-timetable', 'v-passenger'],
    masteredVocabIds: [],
    customVocab: [],
    bestGameScores: {
      whack: 0,
      spelling: 0,
      rain: 0,
      memory: 0,
      wordhunt: 0,
      crossword: 0,
      puzzleflip: 0,
    },
    daily: createEmptyDaily(),
  };
}

export function loadState(): AppState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return getDefaultState();
    const parsed = JSON.parse(raw) as Partial<AppState>;
    const defaults = getDefaultState();
    const today = getTodayKey();
    const daily =
      parsed.daily && parsed.daily.date === today ? { ...createEmptyDaily(), ...parsed.daily } : createEmptyDaily();

    // Update streak status
    let streak = parsed.streakDays ?? 1;
    if (parsed.lastStudyDate && parsed.lastStudyDate !== today && parsed.lastStudyDate !== getYesterdayKey()) {
      streak = 1;
    }

    return {
      ...defaults,
      ...parsed,
      profile: { ...defaults.profile, ...(parsed.profile || {}) },
      bestGameScores: { ...defaults.bestGameScores, ...(parsed.bestGameScores || {}) },
      daily,
      streakDays: streak,
      lastStudyDate: today,
    };
  } catch {
    return getDefaultState();
  }
}

export function saveState(state: AppState): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // Ignore storage quota errors gracefully
  }
}

export function recordAttemptInState(state: AppState, attempt: AttemptRecord): AppState {
  const today = getTodayKey();
  const isNewDay = state.lastStudyDate !== today;
  const listeningDone = attempt.partScores.some((p) => p.skill === 'listening') ? 1 : 0;
  const addedMinutes = Math.max(1, Math.round(attempt.durationSeconds / 60));

  return {
    ...state,
    coins: state.coins + attempt.earnedCoins,
    diamonds: state.diamonds + attempt.earnedDiamonds,
    streakDays: isNewDay ? state.streakDays + 1 : Math.max(1, state.streakDays),
    lastStudyDate: today,
    attempts: [attempt, ...state.attempts].slice(0, 120),
    daily: {
      ...state.daily,
      date: today,
      questionsAnswered: state.daily.questionsAnswered + attempt.total,
      minutesStudied: state.daily.minutesStudied + addedMinutes,
      listeningDone: state.daily.listeningDone + listeningDone,
    },
  };
}

export function recordGameResult(
  state: AppState,
  gameId: GameId,
  score: number,
  coinsEarned: number
): AppState {
  const today = getTodayKey();
  return {
    ...state,
    coins: state.coins + coinsEarned,
    bestGameScores: {
      ...state.bestGameScores,
      [gameId]: Math.max(state.bestGameScores[gameId] || 0, score),
    },
    daily: {
      ...state.daily,
      date: today,
      gamesPlayed: state.daily.gamesPlayed + 1,
      minutesStudied: state.daily.minutesStudied + 2,
    },
  };
}

export function addCustomVocabItem(state: AppState, item: VocabItem): AppState {
  return {
    ...state,
    customVocab: [item, ...state.customVocab],
    savedVocabIds: Array.from(new Set([item.id, ...state.savedVocabIds])),
  };
}

export function getBestShieldsByExam(attempts: AttemptRecord[]): Record<string, number> {
  const map: Record<string, number> = {};
  for (const a of attempts) {
    if (!map[a.examId] || a.shields > map[a.examId]) {
      map[a.examId] = a.shields;
    }
  }
  return map;
}

export function getSkillStats(attempts: AttemptRecord[]) {
  const buckets = {
    listening: { score: 0, total: 0, attempts: 0 },
    'reading-writing': { score: 0, total: 0, attempts: 0 },
    speaking: { score: 0, total: 0, attempts: 0 },
  };
  const partMap: Record<string, { tag: string; titleVi: string; score: number; total: number; skill: string }> = {};

  for (const att of attempts) {
    for (const ps of att.partScores) {
      buckets[ps.skill].score += ps.score;
      buckets[ps.skill].total += ps.total;
      buckets[ps.skill].attempts += 1;

      const key = ps.flyersPartTag;
      if (!partMap[key]) {
        partMap[key] = { tag: key, titleVi: ps.titleVi, score: 0, total: 0, skill: ps.skill };
      }
      partMap[key].score += ps.score;
      partMap[key].total += ps.total;
    }
  }

  const weakParts = Object.values(partMap)
    .filter((p) => p.total > 0)
    .map((p) => ({ ...p, pct: Math.round((p.score / p.total) * 100) }))
    .sort((a, b) => a.pct - b.pct);

  return { buckets, weakParts };
}

export function exportStateJson(state: AppState): string {
  return JSON.stringify(state, null, 2);
}

export function importStateJson(json: string): AppState | null {
  try {
    const parsed = JSON.parse(json) as Partial<AppState>;
    if (!parsed || typeof parsed !== 'object' || !parsed.profile) return null;
    const defaults = getDefaultState();
    return {
      ...defaults,
      ...parsed,
      profile: { ...defaults.profile, ...parsed.profile },
      bestGameScores: { ...defaults.bestGameScores, ...(parsed.bestGameScores || {}) },
    };
  } catch {
    return null;
  }
}
