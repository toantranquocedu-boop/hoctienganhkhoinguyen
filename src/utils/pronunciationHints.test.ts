import test from 'node:test';
import assert from 'node:assert/strict';
import {
  ADVANCED_LINKING_QUIZ_EXERCISES,
  ADVANCED_STRESS_QUIZ_EXERCISES,
  ENDINGS_QUIZ_EXERCISES,
  INTONATION_QUIZ_EXERCISES,
  IPA_MATCH_EXERCISES,
  LINKING_QUIZ_EXERCISES,
  ODD_ONE_OUT_EXERCISES,
  SENTENCE_STRESS_QUIZ_EXERCISES,
  SILENT_QUIZ_EXERCISES,
  STRESS_QUIZ_EXERCISES,
} from '../data/pronunciationExercises.ts';
import {
  QUICK_PRONUNCIATION_TIPS,
  getEndingsHint,
  getIntonationHint,
  getIpaMatchHint,
  getLinkingHint,
  getOddOneOutHint,
  getSentenceStressHint,
  getSilentHint,
  getStressHint,
} from './pronunciationHints.ts';

test('QUICK_PRONUNCIATION_TIPS provides 4 bilingual RP cheat-sheet cards', () => {
  assert.equal(QUICK_PRONUNCIATION_TIPS.length, 4);
  for (const tip of QUICK_PRONUNCIATION_TIPS) {
    assert.ok(tip.titleVi.trim().length > 0);
    assert.ok(tip.summaryVi.trim().length > 20);
    assert.ok(tip.examples.length >= 2);
  }
});

test('all 120 pronunciation exercises generate non-empty, non-spoiler hints', () => {
  for (const q of ODD_ONE_OUT_EXERCISES) {
    const hint = getOddOneOutHint(q);
    assert.ok(hint.length >= 25, `Hint too short for ${q.id}`);
    assert.ok(!hint.includes(q.words[q.answerIndex].word), `Odd-one-out hint leaked answer word for ${q.id}`);
  }

  for (const q of STRESS_QUIZ_EXERCISES) {
    const hint = getStressHint(q);
    assert.ok(hint.length >= 25, `Hint too short for ${q.id}`);
    assert.ok(!hint.includes(q.ipa), `Stress hint leaked IPA for ${q.id}`);
    assert.ok(
      !hint.includes(q.syllables[q.stressedIndex].toUpperCase()),
      `Stress hint leaked uppercase syllable for ${q.id}`
    );
  }

  for (const q of SILENT_QUIZ_EXERCISES) {
    const hint = getSilentHint(q);
    assert.ok(hint.length >= 25, `Hint too short for ${q.id}`);
    assert.ok(!hint.includes(q.ipa), `Silent hint leaked IPA for ${q.id}`);
    assert.ok(
      !hint.includes(`“${q.silentLetter}”`) && !hint.includes(`"${q.silentLetter}"`),
      `Silent hint leaked exact letter for ${q.id}`
    );
  }

  for (const q of IPA_MATCH_EXERCISES) {
    const hint = getIpaMatchHint(q);
    assert.ok(hint.length >= 25, `Hint too short for ${q.id}`);
    assert.ok(!hint.includes(q.correctIpa), `IPA match hint leaked answer for ${q.id}`);
  }

  for (const q of LINKING_QUIZ_EXERCISES) {
    const hint = getLinkingHint(q);
    assert.ok(hint.length >= 25, `Hint too short for ${q.id}`);
    assert.ok(!hint.includes(q.spokenHint), `Linking hint leaked spokenHint for ${q.id}`);
    assert.ok(!hint.includes(q.correctAnswer), `Linking hint leaked answer for ${q.id}`);
  }

  for (const q of INTONATION_QUIZ_EXERCISES) {
    const hint = getIntonationHint(q);
    assert.ok(hint.length >= 25, `Hint too short for ${q.id}`);
    assert.ok(!hint.includes('↗') && !hint.includes('↘'), `Intonation hint leaked arrow for ${q.id}`);
  }

  for (const q of ENDINGS_QUIZ_EXERCISES) {
    const hint = getEndingsHint(q);
    assert.ok(hint.length >= 25, `Hint too short for ${q.id}`);
    assert.ok(!hint.includes(q.ipa), `Endings hint leaked IPA for ${q.id}`);
  }

  for (const q of SENTENCE_STRESS_QUIZ_EXERCISES) {
    const hint = getSentenceStressHint(q);
    assert.ok(hint.length >= 25, `Hint too short for ${q.id}`);
    const cleanTarget = q.words[q.stressedIndex].replace(/[^a-zA-Z]/g, '').toUpperCase();
    if (cleanTarget.length >= 3) {
      assert.ok(!hint.includes(cleanTarget), `Sentence stress hint leaked target word for ${q.id}`);
    }
  }

  for (const q of ADVANCED_STRESS_QUIZ_EXERCISES) {
    const hint = getStressHint(q);
    assert.ok(hint.length >= 25, `Hint too short for ${q.id}`);
    assert.ok(!hint.includes(q.ipa), `Advanced stress hint leaked IPA for ${q.id}`);
    assert.ok(
      !hint.includes(q.syllables[q.stressedIndex].toUpperCase()),
      `Advanced stress hint leaked uppercase syllable for ${q.id}`
    );
  }

  for (const q of ADVANCED_LINKING_QUIZ_EXERCISES) {
    const hint = getLinkingHint(q);
    assert.ok(hint.length >= 25, `Hint too short for ${q.id}`);
    assert.ok(!hint.includes(q.spokenHint), `Advanced linking hint leaked spokenHint for ${q.id}`);
    assert.ok(!hint.includes(q.correctAnswer), `Advanced linking hint leaked answer for ${q.id}`);
  }
});
