export interface ExamDaySet {
  id: string;
  titleVi: string;
  titleEn: string;
  subtitleVi: string;
  badgeText: string;
  listeningExamId: string;
  rwExamId: string;
  speakingExamId: string;
  bonusCoins: number;
  bonusDiamonds: number;
}

export const EXAM_DAY_SETS: ExamDaySet[] = [
  {
    id: 'exam-day-1',
    titleVi: 'Kỳ Thi Thử Toàn Diện #1 (Chuẩn Mới 2025)',
    titleEn: 'Full Exam Day #1 (Latest Official Format)',
    subtitleVi: 'Listening (25 câu · 25p) → Reading & Writing (44 câu · 40p) → Speaking (4 phần · 12p)',
    badgeText: '15 KHIÊN CHUẨN',
    listeningExamId: 'flyers-listening-4',
    rwExamId: 'flyers-rw-4',
    speakingExamId: 'flyers-speaking-3',
    bonusCoins: 150,
    bonusDiamonds: 5,
  },
  {
    id: 'exam-day-2',
    titleVi: 'Kỳ Thi Thử Toàn Diện #2 (Fun for Flyers & Storyfun)',
    titleEn: 'Full Exam Day #2 (Coursebook Edition)',
    subtitleVi: 'Listening (25 câu · 25p) → Reading & Writing (44 câu · 40p) → Speaking (4 phần · 12p)',
    badgeText: 'ĐỦ 3 MÔN',
    listeningExamId: 'flyers-listening-5',
    rwExamId: 'flyers-rw-5',
    speakingExamId: 'flyers-speaking-1',
    bonusCoins: 150,
    bonusDiamonds: 5,
  },
  {
    id: 'exam-day-3',
    titleVi: 'Kỳ Thi Thử Toàn Diện #3 (Get Ready & Kid’s Box)',
    titleEn: 'Full Exam Day #3 (Challenge Edition)',
    subtitleVi: 'Listening (25 câu · 25p) → Reading & Writing (44 câu · 40p) → Speaking (4 phần · 12p)',
    badgeText: 'TỔNG LỰC A2',
    listeningExamId: 'flyers-listening-6',
    rwExamId: 'flyers-rw-6',
    speakingExamId: 'flyers-speaking-4',
    bonusCoins: 180,
    bonusDiamonds: 6,
  },
];

export interface ActiveExamDaySession {
  setId: string;
  step: 0 | 1 | 2 | 3; // 0 = about to start L, 1 = L done / ready R&W, 2 = R&W done / ready Speaking, 3 = all 3 done
  attemptIds: string[];
  startedAt: string;
}
