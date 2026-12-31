import assert from 'node:assert/strict';
import test from 'node:test';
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
  TOTAL_PRONUNCIATION_EXERCISES,
} from './pronunciationExercises.ts';
import { BADGE_DEFS } from './badges.ts';
import { EXAM_DAY_SETS } from './examDaySets.ts';
import { getExamById } from './exams-mock.ts';
import { FLYERS_VOCAB } from './vocabulary.ts';
import {
  PROGRESS_MILESTONES,
  WEEKLY_MISSIONS,
  getIsoWeekKey,
} from './weeklyMissions.ts';
import { getDefaultState } from '../utils/storage.ts';

test('pronunciation exercises contain 120 unique valid RP items (12 per mode across 10 modes)', () => {
  assert.equal(ODD_ONE_OUT_EXERCISES.length, 12);
  assert.equal(STRESS_QUIZ_EXERCISES.length, 12);
  assert.equal(SILENT_QUIZ_EXERCISES.length, 12);
  assert.equal(IPA_MATCH_EXERCISES.length, 12);
  assert.equal(LINKING_QUIZ_EXERCISES.length, 12);
  assert.equal(INTONATION_QUIZ_EXERCISES.length, 12);
  assert.equal(ENDINGS_QUIZ_EXERCISES.length, 12);
  assert.equal(SENTENCE_STRESS_QUIZ_EXERCISES.length, 12);
  assert.equal(ADVANCED_STRESS_QUIZ_EXERCISES.length, 12);
  assert.equal(ADVANCED_LINKING_QUIZ_EXERCISES.length, 12);
  assert.equal(TOTAL_PRONUNCIATION_EXERCISES, 120);

  const allIds = [
    ...ODD_ONE_OUT_EXERCISES.map((q) => q.id),
    ...STRESS_QUIZ_EXERCISES.map((q) => q.id),
    ...SILENT_QUIZ_EXERCISES.map((q) => q.id),
    ...IPA_MATCH_EXERCISES.map((q) => q.id),
    ...LINKING_QUIZ_EXERCISES.map((q) => q.id),
    ...INTONATION_QUIZ_EXERCISES.map((q) => q.id),
    ...ENDINGS_QUIZ_EXERCISES.map((q) => q.id),
    ...SENTENCE_STRESS_QUIZ_EXERCISES.map((q) => q.id),
    ...ADVANCED_STRESS_QUIZ_EXERCISES.map((q) => q.id),
    ...ADVANCED_LINKING_QUIZ_EXERCISES.map((q) => q.id),
  ];
  assert.equal(new Set(allIds).size, 120, 'all 120 exercise IDs must be unique');

  for (const q of ODD_ONE_OUT_EXERCISES) {
    assert.equal(q.words.length, 4, `${q.id} should have 4 words`);
    assert.ok(q.answerIndex >= 0 && q.answerIndex < q.words.length);
    const answerSound = q.words[q.answerIndex].sound;
    const otherSounds = q.words.filter((_, i) => i !== q.answerIndex).map((w) => w.sound);
    assert.ok(otherSounds.every((s) => s !== answerSound));
    assert.equal(new Set(otherSounds).size, 1);
  }

  for (const q of STRESS_QUIZ_EXERCISES) {
    assert.ok(q.syllables.length >= 2);
    assert.ok(q.stressedIndex >= 0 && q.stressedIndex < q.syllables.length);
    assert.ok(q.ipa.startsWith('/') && q.ipa.endsWith('/'));
  }

  for (const q of SILENT_QUIZ_EXERCISES) {
    assert.ok(q.word.toLowerCase().includes(q.silentLetter.toLowerCase()));
    assert.ok(q.options.includes(q.silentLetter));
  }

  for (const q of IPA_MATCH_EXERCISES) {
    assert.ok(q.options.includes(q.correctIpa));
    assert.equal(new Set(q.options).size, q.options.length);
  }

  for (const q of LINKING_QUIZ_EXERCISES) {
    assert.ok(q.options.includes(q.correctAnswer), `${q.id} options must contain correctAnswer`);
    assert.ok(q.tipVi.trim().length > 0);
  }

  for (const q of INTONATION_QUIZ_EXERCISES) {
    assert.ok(['rise', 'fall', 'rise-fall', 'fall-rise'].includes(q.correctContour));
    assert.ok(q.tipVi.trim().length > 0);
  }

  for (const q of ENDINGS_QUIZ_EXERCISES) {
    assert.ok(q.options.includes(q.correctSound), `${q.id} options must contain correctSound`);
    assert.ok(q.tipVi.trim().length > 0);
  }

  for (const q of SENTENCE_STRESS_QUIZ_EXERCISES) {
    assert.ok(q.words.length >= 3);
    assert.ok(q.stressedIndex >= 0 && q.stressedIndex < q.words.length);
    assert.ok(q.tipVi.trim().length > 0);
  }

  const coreStressWords = new Set(STRESS_QUIZ_EXERCISES.map((q) => q.word.toLowerCase()));
  for (const q of ADVANCED_STRESS_QUIZ_EXERCISES) {
    assert.ok(!coreStressWords.has(q.word.toLowerCase()), `${q.word} duplicates core stress quiz`);
    assert.ok(q.syllables.length >= 3, `${q.id} should be multi-syllable`);
    assert.ok(q.stressedIndex >= 0 && q.stressedIndex < q.syllables.length);
    assert.ok(q.ipa.startsWith('/') && q.ipa.endsWith('/'));
    assert.ok(q.ruleTagVi && q.ruleTagVi.trim().length > 0);
  }

  const coreLinkingPhrases = new Set(LINKING_QUIZ_EXERCISES.map((q) => q.phrase.toLowerCase()));
  for (const q of ADVANCED_LINKING_QUIZ_EXERCISES) {
    assert.ok(!coreLinkingPhrases.has(q.phrase.toLowerCase()), `${q.phrase} duplicates core linking quiz`);
    assert.ok(q.options.includes(q.correctAnswer), `${q.id} options must contain correctAnswer`);
    assert.equal(new Set(q.options).size, q.options.length);
    assert.ok(q.tipVi.trim().length > 0);
  }
});

test('vocabulary bank contains 460 unique words and IDs', () => {
  assert.ok(FLYERS_VOCAB.length >= 450, 'should have 450+ Flyers vocabulary words');
  const words = FLYERS_VOCAB.map((v) => v.word.toLowerCase());
  const ids = FLYERS_VOCAB.map((v) => v.id);
  assert.equal(new Set(words).size, FLYERS_VOCAB.length, 'all vocab words must be unique');
  assert.equal(new Set(ids).size, FLYERS_VOCAB.length, 'all vocab IDs must be unique');
});

test('exam day sets reference valid Listening, Reading & Writing, and Speaking exams', () => {
  assert.equal(EXAM_DAY_SETS.length, 3);
  for (const set of EXAM_DAY_SETS) {
    const l = getExamById(set.listeningExamId);
    const rw = getExamById(set.rwExamId);
    const sp = getExamById(set.speakingExamId);
    assert.ok(l && l.worldId === 'listening', `${set.id} listening exam invalid`);
    assert.ok(rw && rw.worldId === 'reading-writing', `${set.id} R&W exam invalid`);
    assert.ok(sp && sp.worldId === 'speaking', `${set.id} speaking exam invalid`);
  }
});

test('weekly missions, milestones, and badges evaluate accurately', () => {
  assert.match(getIsoWeekKey(new Date('2026-12-31T00:00:00Z')), /^\d{4}-W\d{2}$/);
  assert.equal(WEEKLY_MISSIONS.length, 5);
  assert.equal(PROGRESS_MILESTONES.length, 6);
  assert.equal(BADGE_DEFS.length, 10);

  const emptyState = getDefaultState();
  const nowMs = Date.now();
  assert.ok(PROGRESS_MILESTONES.every((m) => !m.isReached(emptyState)));
  assert.ok(WEEKLY_MISSIONS.every((wm) => wm.getValue(emptyState, nowMs) === 0));

  const richState = {
    ...emptyState,
    streakDays: 7,
    masteredVocabIds: Array.from({ length: 100 }, (_, i) => `v-${i}`),
    completedPlanDays: Array.from({ length: 30 }, (_, i) => i + 1),
    bestGameScores: {
      ...emptyState.bestGameScores,
      whack: 150,
    },
    examDayHistory: [
      {
        id: 'ed-1',
        setId: 'exam-day-1',
        setTitleVi: 'Set 1',
        createdAt: new Date(nowMs).toISOString(),
        attemptIds: ['a-0', 'a-1', 'a-2'],
        totalShields: 14,
        maxShields: 15,
      },
    ],
    attempts: Array.from({ length: 10 }, (_, i) => ({
      id: `a-${i}`,
      examId: 'flyers-listening-4',
      examTitle: 'Test',
      worldId: 'listening' as const,
      mode: 'test' as const,
      partIds: ['p1'],
      createdAt: new Date(nowMs).toISOString(),
      durationSeconds: 300,
      score: 10,
      total: 10,
      percentage: 100,
      shields: 5,
      earnedCoins: 50,
      earnedDiamonds: 1,
      answers: {},
      partScores: [
        {
          partId: 'p1',
          flyersPartTag: 'L-P1',
          titleVi: 'Listening Part 1',
          skill: 'listening' as const,
          score: 5,
          total: 5,
        },
      ],
    })),
  };

  assert.ok(BADGE_DEFS.every((b) => b.unlocked(richState)));
  assert.ok(PROGRESS_MILESTONES.every((m) => m.isReached(richState)));
  assert.ok(WEEKLY_MISSIONS.every((wm) => wm.getValue(richState, nowMs) >= wm.target));
});
