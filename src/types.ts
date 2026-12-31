export type Language = 'vi' | 'en';

export type SkillCategory = 'listening' | 'reading-writing' | 'speaking' | 'mock' | 'vocabulary' | 'movers';

export type ExamMode = 'test' | 'practice';

export type AppRoute =
  | { name: 'lobby' }
  | { name: 'map'; worldId: SkillCategory }
  | { name: 'exam'; examId: string; mode: ExamMode; partIds?: string[] }
  | { name: 'result'; attemptId: string }
  | { name: 'practice' }
  | { name: 'pronunciation' }
  | { name: 'games'; initialGame?: GameId }
  | { name: 'notebook'; initialFilter?: 'all' | 'saved' | 'mastered' | 'due' | VocabTopic }
  | { name: 'exam-day' }
  | { name: 'grammar' }
  | { name: 'parent' };

export type GameId = 'whack' | 'spelling' | 'rain' | 'memory' | 'wordhunt' | 'crossword' | 'puzzleflip';

export interface AudioLine {
  speaker: 'Narrator' | 'Man' | 'Woman' | 'Boy' | 'Girl';
  text: string;
}

export interface OptionItem {
  id: string;
  label: string;
  sceneKey?: string;
  sublabel?: string;
}

export interface BaseQuestion {
  id: string;
  number: number;
  prompt: string;
  explanationVi: string;
  explanationEn: string;
  vocabTip?: { word: string; meaningVi: string; ipa?: string };
}

export interface MultipleChoiceQuestion extends BaseQuestion {
  kind: 'mcq';
  options: OptionItem[];
  correctAnswer: string;
  imageScene?: string;
}

export interface MatchWordQuestion extends BaseQuestion {
  kind: 'word-match';
  correctAnswer: string;
}

export interface DialogueMatchQuestion extends BaseQuestion {
  kind: 'dialogue-match';
  speakerName: string;
  correctAnswer: string;
}

export interface GapFillQuestion extends BaseQuestion {
  kind: 'gap-fill';
  correctAnswer: string;
  acceptedAnswers?: string[];
  hint?: string;
}

export interface SentenceCompletionQuestion extends BaseQuestion {
  kind: 'sentence-complete';
  before: string;
  after: string;
  correctAnswer: string;
  acceptedAnswers?: string[];
  maxWords?: number;
}

export interface ListeningColourQuestion extends BaseQuestion {
  kind: 'colour-item';
  targetObjectId: string;
  targetObjectLabel: string;
  correctColour: string;
  correctAnswer: string;
}

export interface WritingPromptQuestion extends BaseQuestion {
  kind: 'writing-story';
  minWords: number;
  suggestedKeywords: string[];
  sampleAnswer: string;
  checklistVi: string[];
  correctAnswer: string;
}

export interface SpeakingTaskQuestion extends BaseQuestion {
  kind: 'speaking-task';
  sampleAnswer: string;
  keyPhrases: string[];
  followUpTipVi: string;
  correctAnswer: string;
}

export type Question =
  | MultipleChoiceQuestion
  | MatchWordQuestion
  | DialogueMatchQuestion
  | GapFillQuestion
  | SentenceCompletionQuestion
  | ListeningColourQuestion
  | WritingPromptQuestion
  | SpeakingTaskQuestion;

export type PartFormat =
  | 'mcq-cards'
  | 'word-match-def'
  | 'dialogue-match'
  | 'story-gap-fill'
  | 'cloze-mcq'
  | 'sentence-complete'
  | 'open-cloze'
  | 'picture-writing'
  | 'listen-notes'
  | 'listen-match-people'
  | 'listen-colour'
  | 'speaking-differences'
  | 'speaking-exchange'
  | 'speaking-story'
  | 'speaking-qa';

export interface ExamPart {
  id: string;
  partLabel: string;
  title: string;
  titleVi: string;
  instructions: string;
  instructionsVi: string;
  format: PartFormat;
  skill: 'listening' | 'reading-writing' | 'speaking';
  flyersPartTag: string;
  exampleText?: string;
  exampleAnswer?: string;
  sceneKey?: string;
  sceneKeyRight?: string;
  audioScript?: AudioLine[];
  wordBank?: string[];
  dialogueOptions?: { id: string; text: string }[];
  storyTitle?: string;
  storyParagraphs?: string[];
  infoCardLeft?: { title: string; rows: { label: string; value: string }[] };
  infoCardRight?: { title: string; rows: { label: string; value: string }[] };
  questions: Question[];
  extraTitleQuestion?: {
    id: string;
    prompt: string;
    options: OptionItem[];
    correctAnswer: string;
    explanationVi: string;
    explanationEn: string;
  };
}

export interface Exam {
  id: string;
  worldId: SkillCategory;
  title: string;
  titleVi: string;
  subtitle: string;
  level: 'MOVERS' | 'FLYERS' | 'MIX';
  difficulty: 1 | 2 | 3;
  recommendedMinutes: number;
  parts: ExamPart[];
  rewardCoins: number;
  rewardDiamonds: number;
  badgeTag?: string;
}

export interface AiFeedback {
  source: 'gemini' | 'local';
  shields: number; // 1–5
  summaryVi: string;
  scores: { label: string; value: number; max: number }[];
  corrections: { original: string; better: string; reasonVi: string }[];
  improvedAnswer: string;
  encouragementVi: string;
}

export interface AttemptRecord {
  id: string;
  examId: string;
  examTitle: string;
  worldId: SkillCategory;
  mode: ExamMode;
  partIds: string[];
  answers: Record<string, string>;
  score: number;
  total: number;
  percentage: number;
  shields: number;
  durationSeconds: number;
  createdAt: string;
  earnedCoins: number;
  earnedDiamonds: number;
  partScores: {
    partId: string;
    flyersPartTag: string;
    titleVi: string;
    skill: 'listening' | 'reading-writing' | 'speaking';
    score: number;
    total: number;
  }[];
}

export interface VocabItem {
  id: string;
  word: string;
  ipa: string;
  meaningVi: string;
  pos: string;
  topic: VocabTopic;
  example: string;
  exampleVi: string;
  emoji: string;
  level: 'A1' | 'A2';
  isCustom?: boolean;
}

export type VocabTopic =
  | 'space'
  | 'jobs'
  | 'school'
  | 'travel'
  | 'food'
  | 'nature'
  | 'sports'
  | 'grammar';

export interface ShopItem {
  id: string;
  type: 'theme' | 'hat';
  nameVi: string;
  nameEn: string;
  priceCoins: number;
  priceDiamonds: number;
  preview: string;
  descriptionVi: string;
}

export interface ExamTheme {
  id: string;
  nameVi: string;
  nameEn: string;
  bgStyle: string;
  isDarkOverlay?: boolean;
  priceCoins: number;
  swatch: string;
  decorEmojis: string[];
}

export interface UserProfile {
  childName: string;
  dailyGoalMinutes: number;
  audioRate: number;
  parentPin: string;
  soundEnabled: boolean;
  language: Language;
  activeThemeId: string;
  activeHatId: string;
  geminiApiKey?: string;
  geminiModel?: string;
}

export interface DailyProgress {
  date: string;
  questionsAnswered: number;
  minutesStudied: number;
  listeningDone: number;
  gamesPlayed: number;
  vocabReviewed: number;
  claimedQuestIds: string[];
}

export type VocabReviewRating = 'again' | 'hard' | 'good';

export interface VocabReviewEntry {
  box: number; // 0 = learning/again, 1 = 1d, 2 = 4d, 3 = 7d, 4 = 14d
  nextReviewDate: string; // YYYY-MM-DD
  lastReviewedDate: string; // YYYY-MM-DD
}

export interface AppState {
  profile: UserProfile;
  coins: number;
  diamonds: number;
  streakDays: number;
  lastStudyDate: string;
  unlockedThemeIds: string[];
  unlockedHatIds: string[];
  attempts: AttemptRecord[];
  savedVocabIds: string[];
  masteredVocabIds: string[];
  vocabReview?: Record<string, VocabReviewEntry>;
  completedPlanDays?: number[];
  weeklyMissions?: { weekKey: string; claimedIds: string[] };
  examDayHistory?: {
    id: string;
    setId: string;
    setTitleVi: string;
    createdAt: string;
    attemptIds: string[];
    totalShields: number;
    maxShields: number;
  }[];
  customVocab: VocabItem[];
  bestGameScores: Record<GameId, number>;
  daily: DailyProgress;
}

export interface WorldConfig {
  id: SkillCategory;
  nameVi: string;
  nameEn: string;
  planetLabel: string;
  cefr: string;
  descriptionVi: string;
  descriptionEn: string;
  accentColor: string;
  glowColor: string;
  badgeText: string;
}
