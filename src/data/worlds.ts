import type { DailyProgress, WorldConfig } from '../types';

export const WORLDS: WorldConfig[] = [
  {
    id: 'listening',
    nameVi: 'Hành Tinh Nghe',
    nameEn: 'Listening Planet',
    planetLabel: 'FLYERS LISTENING',
    cefr: 'A2',
    descriptionVi: 'Đủ 5 dạng bài Nghe chuẩn Cambridge Flyers kèm giọng đọc bản xứ chậm/vừa.',
    descriptionEn: 'All 5 Cambridge Flyers Listening parts with adjustable native audio.',
    accentColor: '#38BDF8',
    glowColor: 'rgba(56, 189, 248, 0.55)',
    badgeText: '5 PARTS',
  },
  {
    id: 'reading-writing',
    nameVi: 'Đọc & Viết A2',
    nameEn: 'Reading & Writing',
    planetLabel: 'FLYERS R&W',
    cefr: 'A2',
    descriptionVi: 'Trọn bộ 7 Parts: nối định nghĩa, hội thoại, điền truyện, ngữ pháp & viết truyện tranh.',
    descriptionEn: 'All 7 parts: definitions, dialogues, story blanks, grammar cloze & writing.',
    accentColor: '#A78BFA',
    glowColor: 'rgba(167, 139, 250, 0.55)',
    badgeText: '7 PARTS',
  },
  {
    id: 'speaking',
    nameVi: 'Phòng Thu Nói A2',
    nameEn: 'Speaking Studio',
    planetLabel: 'FLYERS SPEAKING',
    cefr: 'A2',
    descriptionVi: 'Thu âm giọng thật, nghe lại & so sánh câu mẫu cho đủ 4 phần thi Nói.',
    descriptionEn: 'Record your voice, replay, and compare model answers across 4 speaking parts.',
    accentColor: '#FB7185',
    glowColor: 'rgba(251, 113, 133, 0.55)',
    badgeText: 'MIC THẬT',
  },
  {
    id: 'mock',
    nameVi: 'Đấu Trường Thi Thử',
    nameEn: 'Full Mock Exams',
    planetLabel: 'MOCK EXAM',
    cefr: 'A2',
    descriptionVi: 'Đề thi thử tổng hợp bấm giờ chuẩn phòng thi thật, quy đổi 1–5 Khiên Cambridge.',
    descriptionEn: 'Timed full-simulation Flyers exam with instant 1–5 Cambridge Shield grading.',
    accentColor: '#FFB830',
    glowColor: 'rgba(255, 184, 48, 0.55)',
    badgeText: 'CHUẨN THI',
  },
  {
    id: 'vocabulary',
    nameVi: 'Vương Quốc Từ Vựng',
    nameEn: 'Vocab Kingdom',
    planetLabel: 'VOCABULARY',
    cefr: 'A2',
    descriptionVi: 'Mini-test & kiểm tra nhanh từ vựng Flyers theo chủ đề kèm phát âm IPA.',
    descriptionEn: 'Topic vocabulary quizzes and mini-challenges tailored for A2 Flyers.',
    accentColor: '#34D399',
    glowColor: 'rgba(52, 211, 153, 0.55)',
    badgeText: '150+ TỪ',
  },
  {
    id: 'movers',
    nameVi: 'Trạm Ôn Nền Movers',
    nameEn: 'Movers Bridge',
    planetLabel: 'WARM-UP',
    cefr: 'A1→A2',
    descriptionVi: 'Khởi động nhẹ nhàng, củng cố cấu trúc nền tảng trước khi bứt tốc lên Flyers.',
    descriptionEn: 'Warm-up bridge challenges to lock in key grammar & listening basics.',
    accentColor: '#F59E0B',
    glowColor: 'rgba(245, 158, 11, 0.55)',
    badgeText: 'KHỞI ĐỘNG',
  },
];

export interface DailyQuestDef {
  id: string;
  titleVi: string;
  titleEn: string;
  target: number;
  rewardCoins: number;
  rewardDiamonds: number;
  getValue: (daily: DailyProgress) => number;
}

export const DAILY_QUESTS: DailyQuestDef[] = [
  {
    id: 'q-answer-10',
    titleVi: 'Hoàn thành 10 câu hỏi hôm nay',
    titleEn: 'Answer 10 questions today',
    target: 10,
    rewardCoins: 40,
    rewardDiamonds: 1,
    getValue: (d) => d.questionsAnswered,
  },
  {
    id: 'q-listen-1',
    titleVi: 'Luyện 1 bài Listening',
    titleEn: 'Complete 1 Listening practice',
    target: 1,
    rewardCoins: 35,
    rewardDiamonds: 1,
    getValue: (d) => d.listeningDone,
  },
  {
    id: 'q-vocab-5',
    titleVi: 'Ôn 5 thẻ từ vựng trong Sổ tay',
    titleEn: 'Review 5 flashcards',
    target: 5,
    rewardCoins: 30,
    rewardDiamonds: 0,
    getValue: (d) => d.vocabReviewed,
  },
  {
    id: 'q-game-1',
    titleVi: 'Chơi 1 mini-game từ vựng',
    titleEn: 'Play 1 vocabulary game',
    target: 1,
    rewardCoins: 25,
    rewardDiamonds: 0,
    getValue: (d) => d.gamesPlayed,
  },
];

export const MILO_TIPS_VI: string[] = [
  'Mẹo Flyers Listening Part 2: Luôn lắng nghe xem từ có được đánh vần từng chữ cái không nhé!',
  'Đọc kỹ câu hỏi Reading Part 1 trước khi chọn — chú ý từ số ít và số nhiều!',
  'Khi làm Part 3 điền truyện, hãy xác định xem chỗ trống cần danh từ, động từ hay tính từ nhé.',
  'Trong Writing Part 7, chỉ cần viết đủ 20–30 từ rõ ràng, dùng thì Quá khứ đơn (Past Simple) thật chuẩn!',
  'Ở bài Speaking Part 1, con chỉ cần nói ngắn gọn kiểu: "In my picture, the man is wearing a red hat."',
  'Mỗi ngày luyện 15 phút đều đặn tốt hơn học dồn 2 tiếng vào cuối tuần đấy!',
  'Nhấn nút "Tắt đèn" khi làm bài nếu con thấy màn hình hơi chói để tập trung hơn nhé.',
  'Đừng sợ sai! Mỗi câu sai bấm lưu vào Sổ tay sẽ giúp con nhớ lâu gấp 3 lần.',
];

export const MILO_TIPS_EN: string[] = [
  'Listening Part 2 tip: Watch out for names spelt letter by letter!',
  'Reading Part 1 tip: Check singular vs plural endings carefully.',
  'For Part 3 gap-fill, decide if the blank needs a noun, verb, or adjective first.',
  'In Writing Part 7, aim for 20+ clear words using Past Simple verbs.',
  'Speaking Part 1 tip: Keep it clear — "In my picture, the sky is cloudy."',
  '15 minutes every day beats cramming 2 hours at the weekend!',
];
