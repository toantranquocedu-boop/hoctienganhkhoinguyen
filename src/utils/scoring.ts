import type { AttemptRecord, Exam, ExamMode, ExamPart, Question } from '../types';

export function normalizeAnswer(input: string): string {
  return input
    .trim()
    .toLowerCase()
    .replace(/[.,!?;:"'()]/g, '')
    .replace(/\s+/g, ' ');
}

export function isQuestionCorrect(question: Question, rawAnswer: string | undefined): boolean {
  if (!rawAnswer || !rawAnswer.trim()) return false;
  const userNorm = normalizeAnswer(rawAnswer);

  if (question.kind === 'writing-story') {
    const words = rawAnswer.trim().split(/\s+/).filter(Boolean);
    return words.length >= question.minWords;
  }

  if (question.kind === 'speaking-task') {
    return rawAnswer === 'completed' || rawAnswer.startsWith('recorded:');
  }

  if (question.kind === 'mcq' || question.kind === 'dialogue-match' || question.kind === 'colour-item') {
    return userNorm === normalizeAnswer(question.correctAnswer);
  }

  if (question.kind === 'word-match') {
    return userNorm === normalizeAnswer(question.correctAnswer);
  }

  if (question.kind === 'gap-fill' || question.kind === 'sentence-complete') {
    const targets = [question.correctAnswer, ...(question.acceptedAnswers || [])].map(normalizeAnswer);
    return targets.includes(userNorm);
  }

  return false;
}

/**
 * Convert percentage (0–100) into Cambridge YLE Shields (1–5)
 */
export function percentageToShields(pct: number): number {
  if (pct >= 88) return 5;
  if (pct >= 72) return 4;
  if (pct >= 54) return 3;
  if (pct >= 34) return 2;
  return 1;
}

export function gradePart(
  part: ExamPart,
  answers: Record<string, string>
): { score: number; total: number } {
  let score = 0;
  let total = 0;

  for (const q of part.questions) {
    total += 1;
    if (isQuestionCorrect(q, answers[q.id])) {
      score += 1;
    }
  }

  if (part.extraTitleQuestion) {
    total += 1;
    const ans = answers[part.extraTitleQuestion.id];
    if (ans && normalizeAnswer(ans) === normalizeAnswer(part.extraTitleQuestion.correctAnswer)) {
      score += 1;
    }
  }

  return { score, total };
}

export function buildAttemptRecord(
  exam: Exam,
  mode: ExamMode,
  selectedPartIds: string[],
  answers: Record<string, string>,
  durationSeconds: number
): AttemptRecord {
  const activeParts = exam.parts.filter((p) => selectedPartIds.includes(p.id));
  let totalScore = 0;
  let totalQuestions = 0;

  const partScores = activeParts.map((part) => {
    const { score, total } = gradePart(part, answers);
    totalScore += score;
    totalQuestions += total;
    return {
      partId: part.id,
      flyersPartTag: part.flyersPartTag,
      titleVi: part.titleVi,
      skill: part.skill,
      score,
      total,
    };
  });

  const percentage = totalQuestions > 0 ? Math.round((totalScore / totalQuestions) * 100) : 0;
  const shields = percentageToShields(percentage);

  const completionRatio = activeParts.length / Math.max(1, exam.parts.length);
  const scoreMultiplier = 0.25 + (percentage / 100) * 0.95;
  const earnedCoins =
    percentage < 15
      ? Math.max(5, Math.round(percentage))
      : Math.max(12, Math.round(exam.rewardCoins * completionRatio * scoreMultiplier));
  const earnedDiamonds =
    shields >= 4 ? Math.max(1, Math.round(exam.rewardDiamonds * completionRatio)) : shields >= 3 ? 1 : 0;

  return {
    id: `att-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
    examId: exam.id,
    examTitle: exam.titleVi,
    worldId: exam.worldId,
    mode,
    partIds: selectedPartIds,
    answers,
    score: totalScore,
    total: totalQuestions,
    percentage,
    shields,
    durationSeconds,
    createdAt: new Date().toISOString(),
    earnedCoins,
    earnedDiamonds,
    partScores,
  };
}

export function formatTime(seconds: number): string {
  const s = Math.max(0, Math.floor(seconds));
  const mm = Math.floor(s / 60);
  const ss = s % 60;
  return `${String(mm).padStart(2, '0')}:${String(ss).padStart(2, '0')}`;
}
