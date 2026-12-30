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
    assert.ok(mockExams.length >= 3);

    // Every single question across ALL_EXAMS must have a non-empty answer and Vietnamese explanation
    for (const exam of ALL_EXAMS) {
      for (const part of exam.parts) {
        for (const q of part.questions) {
          assert.ok(q.correctAnswer.trim().length > 0, `Missing correctAnswer in ${q.id}`);
          assert.ok(q.explanationVi.trim().length > 0, `Missing explanationVi in ${q.id}`);
        }
      }
    }
  });
});
