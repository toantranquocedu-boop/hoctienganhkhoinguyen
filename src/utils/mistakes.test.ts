import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { ALL_EXAMS, getExamById } from '../data/exams-mock';
import { buildAttemptRecord } from './scoring';
import {
  buildMistakeReviewExam,
  extractUnresolvedMistakes,
  MISTAKE_REVIEW_EXAM_ID,
  resolveAttemptParts,
} from './mistakes';

describe('Automatic Sai Đâu Luyện Đó mistake review engine', () => {
  it('extracts missed objective questions and ignores answered-correctly questions', () => {
    const exam = getExamById('flyers-rw-4')!;
    const part1 = exam.parts[0]; // 10 definitions with wordBank
    const answers: Record<string, string> = {};
    part1.questions.forEach((q, idx) => {
      // Answer first 8 correctly, miss last 2
      answers[q.id] = idx < 8 ? q.correctAnswer : 'wrong answer';
    });

    const attempt = buildAttemptRecord(exam, 'practice', [part1.id], answers, 120);
    const unresolved = extractUnresolvedMistakes([attempt], ALL_EXAMS);

    assert.equal(unresolved.length, 2);
    assert.deepEqual(
      unresolved.map((u) => u.questionId).sort(),
      [part1.questions[8].id, part1.questions[9].id].sort()
    );
  });

  it('builds a dynamic review exam preserving original wordBank and audio context', () => {
    const rwExam = getExamById('flyers-rw-4')!;
    const rwPart1 = rwExam.parts[0];
    const listenExam = getExamById('flyers-listening-4')!;
    const listenPart1 = listenExam.parts[0];

    const a1 = buildAttemptRecord(
      rwExam,
      'practice',
      [rwPart1.id],
      { [rwPart1.questions[0].id]: 'wrong' },
      60
    );
    const a2 = buildAttemptRecord(
      listenExam,
      'practice',
      [listenPart1.id],
      { [listenPart1.questions[0].id]: 'B' }, // correct is A
      60
    );

    const drill = buildMistakeReviewExam([a2, a1], ALL_EXAMS);
    assert.ok(drill);
    assert.equal(drill.id, MISTAKE_REVIEW_EXAM_ID);

    const rwReviewPart = drill.parts.find((p) => p.id === rwPart1.id);
    assert.ok(rwReviewPart);
    assert.ok(rwReviewPart.wordBank && rwReviewPart.wordBank.length === 15);

    const listenReviewPart = drill.parts.find((p) => p.id === listenPart1.id);
    assert.ok(listenReviewPart);
    assert.equal(listenReviewPart.sceneKey, 'harbour-town');
    assert.ok(listenReviewPart.audioScript && listenReviewPart.audioScript.length > 0);
  });

  it('automatically clears a mistake once answered correctly in a Mistake Review session', () => {
    const exam = getExamById('flyers-listening-4')!;
    const part2 = exam.parts[1]; // 5 gap-fill questions

    // Miss q1 and q2 initially
    const initialAnswers: Record<string, string> = {};
    part2.questions.forEach((q, idx) => {
      initialAnswers[q.id] = idx < 2 ? 'wrong' : q.correctAnswer;
    });
    const attempt1 = {
      ...buildAttemptRecord(exam, 'practice', [part2.id], initialAnswers, 90),
      createdAt: '2026-01-01T10:00:00.000Z',
    };

    const drill = buildMistakeReviewExam([attempt1], ALL_EXAMS)!;
    assert.equal(drill.parts[0].questions.length, 2);

    // Fix q1 in mistake review, still miss q2
    const reviewAnswers: Record<string, string> = {
      [part2.questions[0].id]: part2.questions[0].correctAnswer,
      [part2.questions[1].id]: '',
    };
    const attempt2 = {
      ...buildAttemptRecord(drill, 'practice', [part2.id], reviewAnswers, 45),
      createdAt: '2026-01-01T10:05:00.000Z',
    };

    // State stores newest-first: [attempt2, attempt1]
    const remaining = extractUnresolvedMistakes([attempt2, attempt1], ALL_EXAMS);
    assert.equal(remaining.length, 1);
    assert.equal(remaining[0].questionId, part2.questions[1].id);

    // Verify ResultPage part resolution for the Mistake Review attempt
    const resolvedParts = resolveAttemptParts(attempt2, ALL_EXAMS);
    assert.equal(resolvedParts.length, 1);
    assert.equal(resolvedParts[0].questions.length, 2);
  });
});
