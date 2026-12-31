import type { Exam } from '../types';
import { LISTENING_EXAMS } from './exams-listening';
import { RW_EXAMS } from './exams-rw';
import { SPEAKING_EXAMS } from './exams-speaking';
import { EXPANSION_EXAMS } from './exams-expansion';
import { LATEST_2025_EXAMS } from './exams-2025';
import { CURRICULUM_VOCAB_AND_GRAMMAR_EXAMS } from './exams-curriculum-listen-vocab';
import { CURRICULUM_RW_AND_MOCK_EXAMS } from './exams-curriculum-rw';
import { RW_P34_ADVANCED_EXAMS } from './exams-rw-p34-advanced';

export const MOCK_AND_BONUS_EXAMS: Exam[] = [
  {
    id: 'flyers-mock-1',
    worldId: 'mock',
    title: 'Official-Style Flyers Mock Exam #1',
    titleVi: 'Đề Thi Thử Tổng Hợp A2 Flyers #1',
    subtitle: 'Listening + Reading & Writing + Timer Simulation',
    level: 'FLYERS',
    difficulty: 3,
    recommendedMinutes: 25,
    rewardCoins: 180,
    rewardDiamonds: 5,
    badgeTag: 'ĐỀ TỔNG HỢP',
    parts: [
      LISTENING_EXAMS[0].parts[1], // Listening Part 2 notes
      LISTENING_EXAMS[0].parts[3], // Listening Part 4 MCQs
      RW_EXAMS[0].parts[0],        // R&W Part 1 definitions
      RW_EXAMS[0].parts[3],        // R&W Part 4 grammar cloze
      RW_EXAMS[0].parts[5],        // R&W Part 6 open cloze
    ],
  },
  {
    id: 'flyers-vocab-quiz-1',
    worldId: 'vocabulary',
    title: 'Vocab Challenge: Space & Jobs',
    titleVi: 'Kiểm Tra Từ Vựng: Vũ Trụ & Nghề Nghiệp',
    subtitle: '10 rapid-fire Flyers A2 vocabulary questions',
    level: 'FLYERS',
    difficulty: 1,
    recommendedMinutes: 6,
    rewardCoins: 60,
    rewardDiamonds: 1,
    badgeTag: 'ÔN NHANH 5P',
    parts: [
      {
        id: 'vq1-p1',
        partLabel: 'Quiz',
        title: 'Space, Science & Jobs Quiz',
        titleVi: 'Chọn đúng từ tiếng Anh theo nghĩa',
        instructions: 'Read the Vietnamese clue or definition and pick the exact Flyers word.',
        instructionsVi: 'Đọc gợi ý tiếng Việt/Anh và chọn thật nhanh từ vựng Flyers chuẩn.',
        format: 'mcq-cards',
        skill: 'reading-writing',
        flyersPartTag: 'Vocab A2',
        questions: [
          {
            id: 'vq1-q1',
            number: 1,
            kind: 'mcq',
            prompt: 'Which word means "kính thiên văn"?',
            options: [
              { id: 'A', label: 'telescope', sublabel: '🔭' },
              { id: 'B', label: 'timetable', sublabel: '🗓️' },
              { id: 'C', label: 'suitcase', sublabel: '💼' },
            ],
            correctAnswer: 'A',
            explanationVi: 'telescope = kính thiên văn. timetable = thời khóa biểu; suitcase = vali.',
            explanationEn: 'A telescope helps you see distant stars.',
          },
          {
            id: 'vq1-q2',
            number: 2,
            kind: 'mcq',
            prompt: 'Who writes articles for a newspaper or magazine?',
            options: [
              { id: 'A', label: 'mechanic', sublabel: '🔧' },
              { id: 'B', label: 'journalist', sublabel: '📰' },
              { id: 'C', label: 'pilot', sublabel: '✈️' },
            ],
            correctAnswer: 'B',
            explanationVi: 'journalist = nhà báo, phóng viên.',
            explanationEn: 'A journalist writes news stories.',
          },
          {
            id: 'vq1-q3',
            number: 3,
            kind: 'mcq',
            prompt: 'Which word means "cuộc thi / giải đấu"?',
            options: [
              { id: 'A', label: 'environment', sublabel: '🌍' },
              { id: 'B', label: 'competition', sublabel: '🏆' },
              { id: 'C', label: 'experiment', sublabel: '🧪' },
            ],
            correctAnswer: 'B',
            explanationVi: 'competition = cuộc thi.',
            explanationEn: 'You can win a prize in a competition.',
          },
          {
            id: 'vq1-q4',
            number: 4,
            kind: 'mcq',
            prompt: 'If a bag is very, very big, we say it is...',
            options: [
              { id: 'A', label: 'empty', sublabel: '🫙' },
              { id: 'B', label: 'foggy', sublabel: '🌫️' },
              { id: 'C', label: 'enormous', sublabel: '🐋' },
            ],
            correctAnswer: 'C',
            explanationVi: 'enormous = khổng lồ (từ rất hay gặp trong bài đọc Flyers!).',
            explanationEn: 'Enormous means extremely large.',
          },
          {
            id: 'vq1-q5',
            number: 5,
            kind: 'mcq',
            prompt: 'Which word means "môi trường"?',
            options: [
              { id: 'A', label: 'environment', sublabel: '🌍' },
              { id: 'B', label: 'adventure', sublabel: '🧭' },
              { id: 'C', label: 'university', sublabel: '🎓' },
            ],
            correctAnswer: 'A',
            explanationVi: 'environment = môi trường.',
            explanationEn: 'Protect the environment!',
          },
          {
            id: 'vq1-q6',
            number: 6,
            kind: 'mcq',
            prompt: 'Where do people go to buy medicine?',
            options: [
              { id: 'A', label: 'theatre', sublabel: '🎭' },
              { id: 'B', label: 'chemist', sublabel: '💊' },
              { id: 'C', label: 'factory', sublabel: '🏭' },
            ],
            correctAnswer: 'B',
            explanationVi: 'chemist = hiệu thuốc (hoặc dược sĩ) theo tiếng Anh Anh (Cambridge!).',
            explanationEn: 'In British English, you buy medicine at the chemist.',
          },
        ],
      },
    ],
  },
  {
    id: 'movers-bridge-1',
    worldId: 'movers',
    title: 'Movers → Flyers Warm-up',
    titleVi: 'Khởi Động Nhanh: Ôn Nền Movers Lên Flyers',
    subtitle: 'Check past verbs, comparatives & everyday vocabulary',
    level: 'MOVERS',
    difficulty: 1,
    recommendedMinutes: 7,
    rewardCoins: 55,
    rewardDiamonds: 1,
    badgeTag: 'KHỞI ĐỘNG',
    parts: [
      {
        id: 'mb1-p1',
        partLabel: 'Warm-up',
        title: 'Grammar Bridge Quiz',
        titleVi: 'Củng cố ngữ pháp nền trước khi thi Flyers',
        instructions: 'Choose the best answer to complete each sentence.',
        instructionsVi: 'Ôn lại thì Quá khứ đơn, so sánh hơn và giới từ cơ bản.',
        format: 'mcq-cards',
        skill: 'reading-writing',
        flyersPartTag: 'Movers→Flyers',
        questions: [
          {
            id: 'mb1-q1',
            number: 1,
            kind: 'mcq',
            prompt: 'Yesterday, my dad ___ me a new blue bicycle.',
            options: [
              { id: 'buy', label: 'buy' },
              { id: 'bought', label: 'bought' },
              { id: 'buying', label: 'buying' },
            ],
            correctAnswer: 'bought',
            explanationVi: 'Có "Yesterday" -> thì Quá khứ đơn. Quá khứ của "buy" là "bought".',
            explanationEn: 'Past simple of "buy" is "bought".',
          },
          {
            id: 'mb1-q2',
            number: 2,
            kind: 'mcq',
            prompt: 'An elephant is ___ than a kangaroo.',
            options: [
              { id: 'heavy', label: 'heavy' },
              { id: 'heavier', label: 'heavier' },
              { id: 'heaviest', label: 'heaviest' },
            ],
            correctAnswer: 'heavier',
            explanationVi: 'Có "than" là so sánh hơn -> đổi y thành ier: heavier.',
            explanationEn: 'Comparative of heavy is heavier.',
          },
          {
            id: 'mb1-q3',
            number: 3,
            kind: 'mcq',
            prompt: 'My sister is good ___ playing the piano.',
            options: [
              { id: 'at', label: 'at' },
              { id: 'on', label: 'on' },
              { id: 'to', label: 'to' },
            ],
            correctAnswer: 'at',
            explanationVi: 'Cụm cố định trong Cambridge: "good at + V-ing" (giỏi làm gì).',
            explanationEn: 'Always say "good at + verb-ing".',
          },
          {
            id: 'mb1-q4',
            number: 4,
            kind: 'mcq',
            prompt: 'There isn’t ___ milk left in the fridge.',
            options: [
              { id: 'many', label: 'many' },
              { id: 'any', label: 'any' },
              { id: 'a', label: 'a' },
            ],
            correctAnswer: 'any',
            explanationVi: 'Câu phủ định với danh từ không đếm được ("milk") dùng "any".',
            explanationEn: 'Use "any" in negative sentences with uncountable nouns.',
          },
          {
            id: 'mb1-q5',
            number: 5,
            kind: 'mcq',
            prompt: 'What is the opposite of "dangerous"?',
            options: [
              { id: 'noisy', label: 'noisy' },
              { id: 'safe', label: 'safe' },
              { id: 'hungry', label: 'hungry' },
            ],
            correctAnswer: 'safe',
            explanationVi: 'dangerous (nguy hiểm) >< safe (an toàn).',
            explanationEn: 'Safe is the opposite of dangerous.',
          },
        ],
      },
    ],
  },
];

export const ALL_EXAMS: Exam[] = [
  ...LISTENING_EXAMS,
  ...RW_EXAMS,
  ...SPEAKING_EXAMS,
  ...MOCK_AND_BONUS_EXAMS,
  ...EXPANSION_EXAMS,
  ...LATEST_2025_EXAMS,
  ...CURRICULUM_VOCAB_AND_GRAMMAR_EXAMS,
  ...CURRICULUM_RW_AND_MOCK_EXAMS,
  ...RW_P34_ADVANCED_EXAMS,
];

export function getExamById(id: string): Exam | undefined {
  return ALL_EXAMS.find((e) => e.id === id);
}

export function getExamsByWorld(worldId: string): Exam[] {
  return ALL_EXAMS.filter((e) => e.worldId === worldId);
}
