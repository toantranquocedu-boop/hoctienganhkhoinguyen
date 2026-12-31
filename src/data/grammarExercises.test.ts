import assert from 'node:assert/strict';
import test from 'node:test';
import {
  GRAMMAR_FLYERS_MCQ,
  GRAMMAR_GAP_FILL,
  GRAMMAR_MODALS_COMPARE,
  GRAMMAR_QUICK_TIPS,
  GRAMMAR_RELATIVE_CONJ,
  GRAMMAR_SENTENCE_ORDER,
  GRAMMAR_VERB_TENSE,
  TOTAL_GRAMMAR_EXERCISES,
} from './grammarExercises.ts';

test('GRAMMAR_QUICK_TIPS provides 4 bilingual A2 grammar cheat-sheet cards', () => {
  assert.equal(GRAMMAR_QUICK_TIPS.length, 4);
  for (const tip of GRAMMAR_QUICK_TIPS) {
    assert.ok(tip.titleVi.trim().length > 0);
    assert.ok(tip.summaryVi.trim().length > 20);
    assert.ok(tip.examples.length >= 2);
  }
});

test('grammar bank contains 72 unique valid Cambridge A2 Flyers items (12 per mode across 6 modes)', () => {
  assert.equal(GRAMMAR_GAP_FILL.length, 12);
  assert.equal(GRAMMAR_VERB_TENSE.length, 12);
  assert.equal(GRAMMAR_SENTENCE_ORDER.length, 12);
  assert.equal(GRAMMAR_RELATIVE_CONJ.length, 12);
  assert.equal(GRAMMAR_MODALS_COMPARE.length, 12);
  assert.equal(GRAMMAR_FLYERS_MCQ.length, 12);
  assert.equal(TOTAL_GRAMMAR_EXERCISES, 72);

  const allIds = [
    ...GRAMMAR_GAP_FILL.map((q) => q.id),
    ...GRAMMAR_VERB_TENSE.map((q) => q.id),
    ...GRAMMAR_SENTENCE_ORDER.map((q) => q.id),
    ...GRAMMAR_RELATIVE_CONJ.map((q) => q.id),
    ...GRAMMAR_MODALS_COMPARE.map((q) => q.id),
    ...GRAMMAR_FLYERS_MCQ.map((q) => q.id),
  ];
  assert.equal(new Set(allIds).size, 72, 'all 72 grammar exercise IDs must be unique');

  for (const q of GRAMMAR_GAP_FILL) {
    assert.ok(q.wordBank.includes(q.correctAnswer), `${q.id} wordBank must contain answer`);
    assert.equal(new Set(q.wordBank).size, q.wordBank.length);
    assert.ok(q.acceptedAnswers.includes(q.correctAnswer));
    assert.ok(q.hintVi.trim().length >= 15);
    assert.ok(q.explanationVi.trim().length >= 15);
  }

  for (const q of GRAMMAR_VERB_TENSE) {
    assert.ok(q.baseVerb.trim().length > 0);
    assert.ok(q.acceptedAnswers.includes(q.correctAnswer), `${q.id} acceptedAnswers must include correctAnswer`);
    assert.ok(q.hintVi.trim().length >= 15);
    assert.ok(q.explanationVi.trim().length >= 15);
  }

  for (const q of GRAMMAR_SENTENCE_ORDER) {
    assert.equal(q.tokens.join(' '), q.correctSentence, `${q.id} tokens must join into exact correctSentence`);
    assert.equal(
      [...q.shuffledTokens].sort().join('|'),
      [...q.tokens].sort().join('|'),
      `${q.id} shuffledTokens must contain exact same words as tokens`
    );
    assert.notEqual(
      q.shuffledTokens.join(' '),
      q.tokens.join(' '),
      `${q.id} shuffledTokens must actually be shuffled`
    );
    assert.ok(q.hintVi.trim().length >= 15);
    assert.ok(q.explanationVi.trim().length >= 15);
  }

  for (const q of [...GRAMMAR_RELATIVE_CONJ, ...GRAMMAR_MODALS_COMPARE, ...GRAMMAR_FLYERS_MCQ]) {
    assert.ok(q.options.includes(q.correctAnswer), `${q.id} options must include correctAnswer`);
    assert.equal(new Set(q.options).size, q.options.length);
    assert.ok(q.sentence.includes('___'), `${q.id} sentence must include blank marker`);
    assert.ok(q.hintVi.trim().length >= 15);
    assert.ok(q.explanationVi.trim().length >= 15);
  }
});
