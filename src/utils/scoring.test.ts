import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import {
  buildAttemptRecord,
  formatTime,
  isQuestionCorrect,
  normalizeAnswer,
  percentageToShields,
} from './scoring';
import { LISTENING_EXAMS } from '../data/exams-listening';
import { ALL_EXAMS, getExamById, getExamsByWorld } from '../data/exams-mock';

describe('Cambridge Flyers scoring engine', () => {
  it('normalizes whitespace, punctuation, and casing consistently', () => {
    assert.equal(normalizeAnswer('  Mr. Baker! '), 'mr baker');
    assert.equal(normalizeAnswer('Half   Past Eight.'), 'half past eight');
  });

  it('evaluates gap-fill questions against acceptedAnswers', () => {
    const q = LISTENING_EXAMS[0].parts[1].questions[1]; // 8:30 / half past eight
    assert.equal(isQuestionCorrect(q, 'half past eight'), true);
    assert.equal(isQuestionCorrect(q, '8:30'), true);
    assert.equal(isQuestionCorrect(q, '9:30'), false);
  });

  it('maps percentages to 1-5 Cambridge Shields accurately', () => {
    assert.equal(percentageToShields(95), 5);
    assert.equal(percentageToShields(88), 5);
    assert.equal(percentageToShields(75), 4);
    assert.equal(percentageToShields(60), 3);
    assert.equal(percentageToShields(40), 2);
    assert.equal(percentageToShields(10), 1);
  });

  it('builds a full attempt record with accurate score and rewards', () => {
    const exam = LISTENING_EXAMS[0];
    const part1 = exam.parts[0];
    const answers: Record<string, string> = {};
    for (const q of part1.questions) {
      answers[q.id] = q.correctAnswer;
    }
    const record = buildAttemptRecord(exam, 'practice', [part1.id], answers, 95);
    assert.equal(record.score, part1.questions.length);
    assert.equal(record.total, part1.questions.length);
    assert.equal(record.percentage, 100);
    assert.equal(record.shields, 5);
    assert.ok(record.earnedCoins >= 12);
    assert.ok(record.earnedDiamonds >= 1);
  });

  it('formats elapsed seconds as MM:SS', () => {
    assert.equal(formatTime(0), '00:00');
    assert.equal(formatTime(125), '02:05');
  });

  it('verifies latest-format Cambridge A2 Flyers exam bank counts and data integrity', () => {
    const listen4 = getExamById('flyers-listening-4')!;
    const listen4Count = listen4.parts.reduce((s, p) => s + p.questions.length, 0);
    assert.equal(listen4.parts.length, 5);
    assert.equal(listen4Count, 25);

    const rw4 = getExamById('flyers-rw-4')!;
    const rw4Count = rw4.parts.reduce(
      (s, p) => s + p.questions.length + (p.extraTitleQuestion ? 1 : 0),
      0
    );
    assert.equal(rw4.parts.length, 7);
    assert.equal(rw4Count, 44);

    const speak3 = getExamById('flyers-speaking-3')!;
    assert.equal(speak3.parts.length, 4);

    const mockExams = getExamsByWorld('mock');
    assert.ok(mockExams.length >= 5);

    const listen5 = getExamById('flyers-listening-5')!;
    const listen6 = getExamById('flyers-listening-6')!;
    assert.equal(listen5.parts.reduce((s, p) => s + p.questions.length, 0), 25);
    assert.equal(listen6.parts.reduce((s, p) => s + p.questions.length, 0), 25);

    const rw5 = getExamById('flyers-rw-5')!;
    const rw6 = getExamById('flyers-rw-6')!;
    assert.equal(rw5.parts.reduce((s, p) => s + p.questions.length + (p.extraTitleQuestion ? 1 : 0), 0), 44);
    assert.equal(rw6.parts.reduce((s, p) => s + p.questions.length + (p.extraTitleQuestion ? 1 : 0), 0), 44);

    assert.equal(getExamById('flyers-speaking-4')!.parts.length, 4);
    assert.ok(getExamsByWorld('vocabulary').length >= 6);
    assert.ok(getExamsByWorld('movers').length >= 3);

    // Ensure unique exam IDs and unique part/question IDs across non-mock exams
    const seenExamIds = new Set<string>();
    const seenPartIds = new Set<string>();
    const seenQIds = new Set<string>();
    for (const exam of ALL_EXAMS) {
      assert.ok(!seenExamIds.has(exam.id), `Duplicate exam id: ${exam.id}`);
      seenExamIds.add(exam.id);
      for (const part of exam.parts) {
        if (exam.worldId !== 'mock') {
          assert.ok(!seenPartIds.has(part.id), `Duplicate part id: ${part.id}`);
          seenPartIds.add(part.id);
        }
        for (const q of part.questions) {
          if (exam.worldId !== 'mock') {
            assert.ok(!seenQIds.has(q.id), `Duplicate question id: ${q.id}`);
            seenQIds.add(q.id);
          }
          assert.ok(q.correctAnswer.trim().length > 0, `Missing correctAnswer in ${q.id}`);
          assert.ok(q.explanationVi.trim().length > 0, `Missing explanationVi in ${q.id}`);
        }
      }
    }
    assert.ok(ALL_EXAMS.length >= 30, `Expected at least 30 exams, got ${ALL_EXAMS.length}`);
    assert.ok(seenQIds.size >= 400, `Expected at least 400 unique questions, got ${seenQIds.size}`);
  });
});
