import type { AppState } from '../types';

export function getIsoWeekKey(date: Date = new Date()): string {
  const d = new Date(Date.UTC(date.getFullYear(), date.getMonth(), date.getDate()));
  const dayNum = d.getUTCDay() || 7;
  d.setUTCDate(d.getUTCDate() + 4 - dayNum);
  const yearStart = new Date(Date.UTC(d.getUTCFullYear(), 0, 1));
  const weekNo = Math.ceil(((d.getTime() - yearStart.getTime()) / 86400000 + 1) / 7);
  return `${d.getUTCFullYear()}-W${String(weekNo).padStart(2, '0')}`;
}

export function getWeeklyAttempts(state: AppState, nowMs: number = Date.now()) {
  const sevenDaysAgo = nowMs - 7 * 24 * 60 * 60 * 1000;
  return state.attempts.filter((a) => new Date(a.createdAt).getTime() >= sevenDaysAgo);
}

export interface WeeklyMissionDef {
  id: string;
  titleVi: string;
  titleEn: string;
  target: number;
  rewardCoins: number;
  rewardDiamonds: number;
  emoji: string;
  getValue: (state: AppState, nowMs: number) => number;
}

export const WEEKLY_MISSIONS: WeeklyMissionDef[] = [
  {
    id: 'wm-attempts-3',
    titleVi: 'Hoàn thành 3 lượt luyện tập / đề thi tuần này',
    titleEn: 'Complete 3 practice or exam sessions this week',
    target: 3,
    rewardCoins: 70,
    rewardDiamonds: 2,
    emoji: '📝',
    getValue: (s, nowMs) => getWeeklyAttempts(s, nowMs).length,
  },
  {
    id: 'wm-shields-10',
    titleVi: 'Thu thập tổng cộng 10 Khiên Cambridge tuần này',
    titleEn: 'Earn 10 Cambridge Shields this week',
    target: 10,
    rewardCoins: 90,
    rewardDiamonds: 2,
    emoji: '🛡️',
    getValue: (s, nowMs) => getWeeklyAttempts(s, nowMs).reduce((sum, a) => sum + a.shields, 0),
  },
  {
    id: 'wm-listening-1',
    titleVi: 'Chinh phục ít nhất 1 bài Listening tuần này',
    titleEn: 'Complete at least 1 Listening exam this week',
    target: 1,
    rewardCoins: 50,
    rewardDiamonds: 1,
    emoji: '🎧',
    getValue: (s, nowMs) =>
      getWeeklyAttempts(s, nowMs).filter((a) => a.partScores.some((ps) => ps.skill === 'listening')).length,
  },
  {
    id: 'wm-vocab-15',
    titleVi: 'Thuộc lòng từ 15 từ vựng Flyers trở lên',
    titleEn: 'Master at least 15 Flyers words',
    target: 15,
    rewardCoins: 60,
    rewardDiamonds: 1,
    emoji: '📚',
    getValue: (s) => s.masteredVocabIds.length,
  },
  {
    id: 'wm-exam-day-1',
    titleVi: 'Hoàn thành 1 kỳ Thi Thử 3 Môn (15 Khiên)',
    titleEn: 'Finish 1 Full 3-Paper Exam Day (15 Shields)',
    target: 1,
    rewardCoins: 120,
    rewardDiamonds: 3,
    emoji: '🏆',
    getValue: (s) => s.examDayHistory?.length || 0,
  },
];

export interface ProgressMilestoneDef {
  id: string;
  labelVi: string;
  labelEn: string;
  emoji: string;
  goalTextVi: string;
  isReached: (state: AppState) => boolean;
}

export const PROGRESS_MILESTONES: ProgressMilestoneDef[] = [
  {
    id: 'ms-start',
    labelVi: 'Khởi hành',
    labelEn: 'Lift-off',
    emoji: '🚀',
    goalTextVi: 'Bài đầu tiên',
    isReached: (s) => s.attempts.length >= 1,
  },
  {
    id: 'ms-shields-10',
    labelVi: '10 Khiên',
    labelEn: '10 Shields',
    emoji: '🛡️',
    goalTextVi: 'Tích lũy 10 Khiên',
    isReached: (s) => s.attempts.reduce((sum, a) => sum + a.shields, 0) >= 10,
  },
  {
    id: 'ms-vocab-30',
    labelVi: '30 Từ vựng',
    labelEn: '30 Words',
    emoji: '📖',
    goalTextVi: 'Thuộc 30 từ',
    isReached: (s) => s.masteredVocabIds.length >= 30,
  },
  {
    id: 'ms-plan-7',
    labelVi: 'Tuần 1',
    labelEn: 'Week 1',
    emoji: '📅',
    goalTextVi: '7 ngày lộ trình',
    isReached: (s) => (s.completedPlanDays?.length || 0) >= 7,
  },
  {
    id: 'ms-examday',
    labelVi: '15 Khiên',
    labelEn: 'Exam Day',
    emoji: '👑',
    goalTextVi: 'Thi thử 3 môn',
    isReached: (s) => (s.examDayHistory?.length || 0) >= 1,
  },
  {
    id: 'ms-ready',
    labelVi: 'Sẵn sàng A2',
    labelEn: 'A2 Ready',
    emoji: '🎓',
    goalTextVi: '50 Khiên & 100 từ',
    isReached: (s) =>
      s.attempts.reduce((sum, a) => sum + a.shields, 0) >= 50 && s.masteredVocabIds.length >= 100,
  },
];
