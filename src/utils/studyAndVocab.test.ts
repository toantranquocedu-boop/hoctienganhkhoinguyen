import assert from 'node:assert/strict';
import test from 'node:test';
import { FLYERS_VOCAB, VOCAB_TOPICS } from '../data/vocabulary.ts';
import { STUDY_PLAN_30 } from '../data/studyPlan.ts';
import { ALL_EXAMS } from '../data/exams-mock.ts';
import {
  addDaysKey,
  getDefaultState,
  getDueVocabIds,
  recordVocabReview,
  toggleStudyPlanDay,
} from './storage.ts';

test('FLYERS_VOCAB contains 300+ unique Cambridge A2 Flyers words with full metadata', () => {
  assert.ok(FLYERS_VOCAB.length >= 300, `Expected >= 300 words, got ${FLYERS_VOCAB.length}`);

  const validTopics = new Set(VOCAB_TOPICS.map((t) => t.id));
  const ids = new Set<string>();
  const words = new Set<string>();
  const duplicateIds: string[] = [];
  const duplicateWords: string[] = [];

  for (const item of FLYERS_VOCAB) {
    if (ids.has(item.id)) duplicateIds.push(item.id);
    ids.add(item.id);

    const w = item.word.trim().toLowerCase();
    if (words.has(w)) duplicateWords.push(w);
    words.add(w);

    assert.ok(validTopics.has(item.topic), `Invalid topic for ${item.word}: ${item.topic}`);
    assert.ok(item.ipa.trim().startsWith('/') && item.ipa.trim().endsWith('/'), `Invalid IPA for ${item.word}: ${item.ipa}`);
    assert.ok(item.meaningVi.trim().length > 0, `Missing meaningVi for ${item.word}`);
    assert.ok(item.example.trim().length > 0, `Missing example for ${item.word}`);
    assert.ok(item.exampleVi.trim().length > 0, `Missing exampleVi for ${item.word}`);
    assert.ok(item.emoji.trim().length > 0, `Missing emoji for ${item.word}`);
  }

  assert.deepEqual(duplicateIds, [], `Duplicate vocab IDs found: ${duplicateIds.join(', ')}`);
  assert.deepEqual(duplicateWords, [], `Duplicate vocab words found: ${duplicateWords.join(', ')}`);
});

test('Spaced-repetition Leitner scheduling updates boxes, dates, due list, and mastery cleanly', () => {
  const today = '2026-05-10';
  let state = getDefaultState();
  const vocabId = 'v-astronaut';
  const allIds = FLYERS_VOCAB.map((v) => v.id);

  // Initially saved word with no review record is due today
  assert.ok(getDueVocabIds(allIds, state.savedVocabIds, state.vocabReview, today).includes(vocabId));

  // Rate "hard" -> box 1, due tomorrow (+1 day)
  state = recordVocabReview(state, vocabId, 'hard', today);
  assert.equal(state.vocabReview?.[vocabId]?.box, 1);
  assert.equal(state.vocabReview?.[vocabId]?.nextReviewDate, addDaysKey(1, today));
  assert.equal(getDueVocabIds(allIds, state.savedVocabIds, state.vocabReview, today).includes(vocabId), false);
  assert.equal(getDueVocabIds(allIds, state.savedVocabIds, state.vocabReview, addDaysKey(1, today)).includes(vocabId), true);

  // Rate "good" twice -> advances to box 2 (3d) then box 3 (7d) and marks mastered
  state = recordVocabReview(state, vocabId, 'good', addDaysKey(1, today));
  assert.equal(state.vocabReview?.[vocabId]?.box, 2);
  state = recordVocabReview(state, vocabId, 'good', addDaysKey(4, today));
  assert.equal(state.vocabReview?.[vocabId]?.box, 3);
  assert.ok(state.masteredVocabIds.includes(vocabId));

  // Rate "again" -> resets to box 0, due today, removes from mastered
  state = recordVocabReview(state, vocabId, 'again', addDaysKey(11, today));
  assert.equal(state.vocabReview?.[vocabId]?.box, 0);
  assert.equal(state.vocabReview?.[vocabId]?.nextReviewDate, addDaysKey(11, today));
  assert.equal(state.masteredVocabIds.includes(vocabId), false);
  assert.equal(
    getDueVocabIds(allIds, state.savedVocabIds, state.vocabReview, addDaysKey(11, today)).includes(vocabId),
    true
  );
});

test('toggleStudyPlanDay grants bonus once on completion and toggles cleanly', () => {
  const start = getDefaultState();
  const initialCoins = start.coins;

  const done = toggleStudyPlanDay(start, 1);
  assert.equal(done.bonusGranted, true);
  assert.equal(done.state.coins, initialCoins + 30);
  assert.deepEqual(done.state.completedPlanDays, [1]);

  const undone = toggleStudyPlanDay(done.state, 1);
  assert.equal(undone.bonusGranted, false);
  assert.deepEqual(undone.state.completedPlanDays, []);
});

test('STUDY_PLAN_30 has 30 ordered days referencing valid exams and parts in ALL_EXAMS', () => {
  assert.equal(STUDY_PLAN_30.length, 30);
  const examMap = new Map(ALL_EXAMS.map((e) => [e.id, e]));
  const validTopics = new Set(VOCAB_TOPICS.map((t) => t.id));

  STUDY_PLAN_30.forEach((planDay, idx) => {
    assert.equal(planDay.day, idx + 1, `Expected day ${idx + 1}, got ${planDay.day}`);
    assert.ok(planDay.minutes >= 15 && planDay.minutes <= 20, `Day ${planDay.day} minutes out of 15-20 range`);
    assert.ok(validTopics.has(planDay.vocabTopic), `Invalid vocab topic on day ${planDay.day}`);

    const exam = examMap.get(planDay.examId);
    assert.ok(exam, `Missing examId '${planDay.examId}' on day ${planDay.day}`);
    if (planDay.partIds && planDay.partIds.length > 0) {
      const partIds = new Set(exam.parts.map((p) => p.id));
      for (const pid of planDay.partIds) {
        assert.ok(partIds.has(pid), `Missing partId '${pid}' in exam '${planDay.examId}' on day ${planDay.day}`);
      }
    }
  });
});
