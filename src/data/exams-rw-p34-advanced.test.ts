import assert from 'node:assert/strict';
import test from 'node:test';
import { RW_P34_ADVANCED_EXAMS } from './exams-rw-p34-advanced.ts';

test('RW_P34_ADVANCED_EXAMS contains 2 sets, 8 parts, and 64 valid Cambridge Flyers questions', () => {
  assert.equal(RW_P34_ADVANCED_EXAMS.length, 2);

  const partIds = new Set<string>();
  const qIds = new Set<string>();
  let totalQuestions = 0;

  for (const exam of RW_P34_ADVANCED_EXAMS) {
    assert.equal(exam.worldId, 'reading-writing');
    assert.equal(exam.level, 'FLYERS');
    assert.equal(exam.parts.length, 4);

    for (const part of exam.parts) {
      assert.ok(!partIds.has(part.id), `duplicate part id ${part.id}`);
      partIds.add(part.id);
      assert.ok(part.storyParagraphs && part.storyParagraphs.length >= 5, `${part.id} should have rich paragraphs`);
      const storyText = part.storyParagraphs.join(' ');

      if (part.format === 'story-gap-fill') {
        assert.equal(part.flyersPartTag, 'R&W Part 3');
        assert.ok(part.wordBank && part.wordBank.length === 10, `${part.id} wordBank should have 10 words`);
        assert.equal(new Set(part.wordBank).size, 10, `${part.id} wordBank must be unique`);
        assert.equal(part.questions.length, 5);
        for (const q of part.questions) {
          assert.ok(!qIds.has(q.id), `duplicate q id ${q.id}`);
          qIds.add(q.id);
          assert.ok(part.wordBank.includes(q.correctAnswer), `${q.id} answer must exist in wordBank`);
          assert.ok(storyText.includes(`(${q.number}) ___`), `${q.id} gap (${q.number}) missing in storyParagraphs`);
          totalQuestions += 1;
        }
        assert.ok(part.extraTitleQuestion, `${part.id} must have extraTitleQuestion`);
        assert.ok(!qIds.has(part.extraTitleQuestion.id));
        qIds.add(part.extraTitleQuestion.id);
        assert.ok(
          part.extraTitleQuestion.options.some((o) => o.id === part.extraTitleQuestion!.correctAnswer),
          `${part.id} extraTitleQuestion answer must match an option id`
        );
        totalQuestions += 1;
      } else if (part.format === 'cloze-mcq') {
        assert.equal(part.flyersPartTag, 'R&W Part 4');
        assert.equal(part.questions.length, 10);
        for (const q of part.questions) {
          assert.ok(!qIds.has(q.id), `duplicate q id ${q.id}`);
          qIds.add(q.id);
          assert.equal(q.kind, 'mcq');
          if (q.kind === 'mcq') {
            assert.equal(q.options.length, 3, `${q.id} should have 3 Cambridge Part 4 options`);
            assert.ok(q.options.some((o) => o.id === q.correctAnswer), `${q.id} answer missing from options`);
          }
          assert.ok(storyText.includes(`(${q.number}) ___`), `${q.id} gap (${q.number}) missing in storyParagraphs`);
          totalQuestions += 1;
        }
      } else {
        assert.fail(`Unexpected format ${part.format} in ${part.id}`);
      }
    }
  }

  assert.equal(totalQuestions, 64, 'expected 64 total questions across 4 Part 3 + 4 Part 4 passages');
});
