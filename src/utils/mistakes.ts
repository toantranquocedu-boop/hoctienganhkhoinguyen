import type { AttemptRecord, Exam, ExamPart, Question } from '../types';
import { isQuestionCorrect, normalizeAnswer } from './scoring';

export const MISTAKE_REVIEW_EXAM_ID = 'mistake-review';

export interface UnresolvedMistake {
  questionId: string;
  examId: string;
  examTitleVi: string;
  partId: string;
  flyersPartTag: string;
  skill: 'listening' | 'reading-writing' | 'speaking';
  lastMissedAt: string;
  isExtraTitle?: boolean;
}

interface IndexedPart {
  exam: Exam;
  part: ExamPart;
}

interface IndexedQuestion {
  exam: Exam;
  part: ExamPart;
  question?: Question;
  isExtraTitle?: boolean;
}

function isObjectiveQuestion(q: Question): boolean {
  return q.kind !== 'writing-story' && q.kind !== 'speaking-task';
}

function buildCanonicalIndex(allExams: Exam[]): {
  partById: Map<string, IndexedPart>;
  questionById: Map<string, IndexedQuestion>;
} {
  const partById = new Map<string, IndexedPart>();
  const questionById = new Map<string, IndexedQuestion>();

  // Prefer canonical non-mock exams first so source exam titles & metadata are clean
  const ordered = [
    ...allExams.filter((e) => e.worldId !== 'mock'),
    ...allExams.filter((e) => e.worldId === 'mock'),
  ];

  for (const exam of ordered) {
    for (const part of exam.parts) {
      if (!partById.has(part.id)) {
        partById.set(part.id, { exam, part });
      }
      for (const q of part.questions) {
        if (!questionById.has(q.id)) {
          questionById.set(q.id, { exam, part, question: q });
        }
      }
      if (part.extraTitleQuestion && !questionById.has(part.extraTitleQuestion.id)) {
        questionById.set(part.extraTitleQuestion.id, {
          exam,
          part,
          isExtraTitle: true,
        });
      }
    }
  }

  return { partById, questionById };
}

/**
 * Scans attempt history chronologically (oldest → newest) and returns
 * objective questions that were missed and have NOT since been answered correctly.
 */
export function extractUnresolvedMistakes(
  attempts: AttemptRecord[],
  allExams: Exam[]
): UnresolvedMistake[] {
  const { partById, questionById } = buildCanonicalIndex(allExams);
  const unresolved = new Map<string, UnresolvedMistake>();

  // Attempts are stored newest-first; sort chronologically oldest → newest
  const chronological = [...attempts]
    .map((attempt, idx) => ({ attempt, idx, ts: Date.parse(attempt.createdAt) || 0 }))
    .sort((a, b) => (a.ts !== b.ts ? a.ts - b.ts : b.idx - a.idx));

  for (const { attempt } of chronological) {
    if (attempt.examId === MISTAKE_REVIEW_EXAM_ID) {
      for (const [qid, userAns] of Object.entries(attempt.answers || {})) {
        const meta = questionById.get(qid);
        if (!meta) continue;
        if (meta.isExtraTitle && meta.part.extraTitleQuestion) {
          const ok = Boolean(
            userAns &&
              normalizeAnswer(userAns) === normalizeAnswer(meta.part.extraTitleQuestion.correctAnswer)
          );
          if (ok) unresolved.delete(qid);
          else {
            unresolved.set(qid, {
              questionId: qid,
              examId: meta.exam.id,
              examTitleVi: meta.exam.titleVi,
              partId: meta.part.id,
              flyersPartTag: meta.part.flyersPartTag,
              skill: meta.part.skill,
              lastMissedAt: attempt.createdAt,
              isExtraTitle: true,
            });
          }
        } else if (meta.question && isObjectiveQuestion(meta.question)) {
          if (isQuestionCorrect(meta.question, userAns)) {
            unresolved.delete(qid);
          } else {
            unresolved.set(qid, {
              questionId: qid,
              examId: meta.exam.id,
              examTitleVi: meta.exam.titleVi,
              partId: meta.part.id,
              flyersPartTag: meta.part.flyersPartTag,
              skill: meta.part.skill,
              lastMissedAt: attempt.createdAt,
            });
          }
        }
      }
      continue;
    }

    for (const partId of attempt.partIds) {
      const entry = partById.get(partId);
      if (!entry) continue;
      const { exam, part } = entry;

      for (const q of part.questions) {
        if (!isObjectiveQuestion(q)) continue;
        const userAns = attempt.answers?.[q.id];
        if (isQuestionCorrect(q, userAns)) {
          unresolved.delete(q.id);
        } else {
          unresolved.set(q.id, {
            questionId: q.id,
            examId: exam.id,
            examTitleVi: exam.titleVi,
            partId: part.id,
            flyersPartTag: part.flyersPartTag,
            skill: part.skill,
            lastMissedAt: attempt.createdAt,
          });
        }
      }

      if (part.extraTitleQuestion) {
        const eq = part.extraTitleQuestion;
        const userAns = attempt.answers?.[eq.id];
        const ok = Boolean(
          userAns && normalizeAnswer(userAns) === normalizeAnswer(eq.correctAnswer)
        );
        if (ok) {
          unresolved.delete(eq.id);
        } else {
          unresolved.set(eq.id, {
            questionId: eq.id,
            examId: exam.id,
            examTitleVi: exam.titleVi,
            partId: part.id,
            flyersPartTag: part.flyersPartTag,
            skill: part.skill,
            lastMissedAt: attempt.createdAt,
            isExtraTitle: true,
          });
        }
      }
    }
  }

  // Return most recently missed first
  return Array.from(unresolved.values()).reverse();
}

/**
 * Dynamically builds a focused "Sai Đâu Luyện Đó" review Exam containing only
 * unresolved missed questions while preserving each part's original audio, scene,
 * wordBank, dialogueOptions, and reading passages so every question renders faithfully.
 */
export function buildMistakeReviewExam(
  attempts: AttemptRecord[],
  allExams: Exam[],
  maxQuestions = 15
): Exam | null {
  const mistakes = extractUnresolvedMistakes(attempts, allExams).slice(0, maxQuestions);
  if (mistakes.length === 0) return null;

  const { partById } = buildCanonicalIndex(allExams);
  const grouped = new Map<string, Set<string>>();
  for (const m of mistakes) {
    if (!grouped.has(m.partId)) grouped.set(m.partId, new Set());
    grouped.get(m.partId)!.add(m.questionId);
  }

  const parts: ExamPart[] = [];
  let partNum = 1;
  for (const [partId, qidSet] of grouped.entries()) {
    const entry = partById.get(partId);
    if (!entry) continue;
    const orig = entry.part;
    const filteredQuestions = orig.questions.filter((q) => qidSet.has(q.id));
    const includeExtra = Boolean(
      orig.extraTitleQuestion && qidSet.has(orig.extraTitleQuestion.id)
    );

    if (filteredQuestions.length === 0 && !includeExtra) continue;

    parts.push({
      ...orig,
      partLabel: `Ôn phần ${partNum}`,
      questions: filteredQuestions,
      extraTitleQuestion: includeExtra ? orig.extraTitleQuestion : undefined,
    });
    partNum += 1;
  }

  if (parts.length === 0) return null;

  const totalQs = mistakes.length;
  return {
    id: MISTAKE_REVIEW_EXAM_ID,
    worldId: 'mock',
    title: `Mistake Review Drill (${totalQs} questions)`,
    titleVi: `Sai Đâu Luyện Đó (${totalQs} câu hay sai)`,
    subtitle: 'Focused review of previously missed questions — master them to clear!',
    level: 'FLYERS',
    difficulty: 2,
    recommendedMinutes: Math.max(5, Math.ceil(totalQs * 1.2)),
    rewardCoins: Math.min(180, 30 + totalQs * 8),
    rewardDiamonds: totalQs >= 6 ? 3 : 1,
    badgeTag: 'ÔN CÂU SAI',
    parts,
  };
}

/**
 * Resolves ExamParts for ResultPage answer key rendering — supports both
 * standard exams and dynamic Mistake Review attempts.
 */
export function resolveAttemptParts(attempt: AttemptRecord, allExams: Exam[]): ExamPart[] {
  if (attempt.examId !== MISTAKE_REVIEW_EXAM_ID) {
    const exam = allExams.find((e) => e.id === attempt.examId);
    return exam ? exam.parts.filter((p) => attempt.partIds.includes(p.id)) : [];
  }

  const { partById } = buildCanonicalIndex(allExams);
  const answerKeys = new Set(Object.keys(attempt.answers || {}));
  const parts: ExamPart[] = [];

  for (const partId of attempt.partIds) {
    const entry = partById.get(partId);
    if (!entry) continue;
    const orig = entry.part;
    const qs = orig.questions.filter((q) => answerKeys.has(q.id));
    const extra =
      orig.extraTitleQuestion && answerKeys.has(orig.extraTitleQuestion.id)
        ? orig.extraTitleQuestion
        : undefined;
    if (qs.length > 0 || extra) {
      parts.push({
        ...orig,
        questions: qs,
        extraTitleQuestion: extra,
      });
    }
  }

  return parts;
}
