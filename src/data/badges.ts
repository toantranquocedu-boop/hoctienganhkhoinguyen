import type { AppState } from '../types';

export interface BadgeDef {
  id: string;
  titleVi: string;
  titleEn: string;
  descVi: string;
  icon: string;
  unlocked: (state: AppState) => boolean;
}

export const BADGE_DEFS: BadgeDef[] = [
  {
    id: 'first-step',
    titleVi: 'Bước Chân Đầu Tiên',
    titleEn: 'First Flight',
    descVi: 'Hoàn thành bài luyện tập hoặc đề thi đầu tiên.',
    icon: '🚀',
    unlocked: (s) => s.attempts.length >= 1,
  },
  {
    id: 'five-shields',
    titleVi: 'Cao Thủ 5 Khiên',
    titleEn: '5-Shield Star',
    descVi: 'Đạt trọn 5/5 Khiên Cambridge trong một bài thi.',
    icon: '🛡️',
    unlocked: (s) => s.attempts.some((a) => a.shields === 5),
  },
  {
    id: 'exam-explorer',
    titleVi: 'Nhà Thám Hiểm Đề Thi',
    titleEn: 'Exam Explorer',
    descVi: 'Hoàn thành ít nhất 5 lượt làm bài.',
    icon: '🧭',
    unlocked: (s) => s.attempts.length >= 5,
  },
  {
    id: 'streak-3',
    titleVi: 'Ngọn Lửa Chăm Chỉ',
    titleEn: '3-Day Streak',
    descVi: 'Duy trì chuỗi học liên tiếp 3 ngày.',
    icon: '🔥',
    unlocked: (s) => s.streakDays >= 3,
  },
  {
    id: 'streak-7',
    titleVi: 'Chiến Binh Bền Bỉ',
    titleEn: '7-Day Streak',
    descVi: 'Duy trì chuỗi học liên tiếp 7 ngày.',
    icon: '⭐',
    unlocked: (s) => s.streakDays >= 7,
  },
  {
    id: 'vocab-25',
    titleVi: 'Kho Từ Vựng Nhí',
    titleEn: 'Word Collector',
    descVi: 'Đánh dấu thuộc lòng từ 25 từ Flyers trở lên.',
    icon: '📚',
    unlocked: (s) => s.masteredVocabIds.length >= 25,
  },
  {
    id: 'vocab-100',
    titleVi: 'Bậc Thầy Từ Vựng',
    titleEn: 'Word Master',
    descVi: 'Đánh dấu thuộc lòng từ 100 từ Flyers trở lên.',
    icon: '👑',
    unlocked: (s) => s.masteredVocabIds.length >= 100,
  },
  {
    id: 'plan-week1',
    titleVi: 'Tuần 1 Hoàn Thành',
    titleEn: 'Week 1 Champion',
    descVi: 'Hoàn thành 7 ngày trong Lộ trình 30 ngày.',
    icon: '📅',
    unlocked: (s) => (s.completedPlanDays?.length || 0) >= 7,
  },
  {
    id: 'plan-30',
    titleVi: 'Tốt Nghiệp 30 Ngày',
    titleEn: '30-Day Legend',
    descVi: 'Chinh phục trọn vẹn cả 30 ngày lộ trình A2 Flyers.',
    icon: '🎓',
    unlocked: (s) => (s.completedPlanDays?.length || 0) >= 30,
  },
  {
    id: 'arcade-fan',
    titleVi: 'Quán Quân Mini-Game',
    titleEn: 'Arcade Champion',
    descVi: 'Chơi đạt trên 100 điểm ở bất kỳ mini-game nào.',
    icon: '🎮',
    unlocked: (s) => Object.values(s.bestGameScores).some((sc) => sc >= 100),
  },
];
