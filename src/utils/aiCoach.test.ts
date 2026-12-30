import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { localEvaluateSpeaking, localEvaluateWriting } from './aiCoach';

describe('Offline Cambridge A2 Flyers rubric evaluator', () => {
  it('awards 5 shields for a strong 3-picture British English Flyers Part 7 story', () => {
    const story =
      'Last weekend, Tom went camping in a forest beside a lake. First, they put up their tent. Suddenly, it rained heavily, so they stayed inside with a torch. Finally, a colourful rainbow appeared and they sat around a campfire.';
    const fb = localEvaluateWriting(
      story,
      20,
      ['forest', 'tent', 'lake', 'suddenly', 'rained', 'torch', 'rainbow', 'campfire'],
      story
    );

    assert.equal(fb.source, 'local');
    assert.equal(fb.shields, 5);
    assert.equal(fb.corrections.length, 0);
    assert.ok(!fb.summaryVi.toLowerCase().includes('gemini'));
    assert.ok(!fb.summaryVi.toLowerCase().includes('api key'));
  });

  it('catches short length, missing capitalization/punctuation, lowercase i, and US spelling', () => {
    const story = 'i went to my favorite theater with a flashlight and saw a color tent';
    const fb = localEvaluateWriting(story, 20, ['tent', 'forest'], 'Sample answer.');

    assert.equal(fb.source, 'local');
    assert.ok(fb.shields <= 3);
    assert.ok(fb.corrections.some((c) => c.reasonVi.includes('viết hoa chữ cái đầu')));
    assert.ok(fb.corrections.some((c) => c.reasonVi.includes('dấu chấm')));
    assert.ok(fb.corrections.some((c) => c.reasonVi.includes('Đại từ "I"')));
    assert.ok(fb.corrections.some((c) => c.reasonVi.includes('Anh-Anh')));
  });

  it('evaluates Speaking responses offline with connectors and target phrases', () => {
    const fb = localEvaluateSpeaking(
      'In Picture A it is sunny and there is a brown dog, but in Picture B it is cloudy and there is a white cat. Also, the clock shows three o clock whereas in Picture B it is five o clock.',
      [
        'In Picture A it is three o clock, but in Picture B it is five o clock',
        'There is a brown dog in A, whereas there is a white cat in B',
      ],
      'Sample speaking answer.',
      true
    );

    assert.equal(fb.source, 'local');
    assert.ok(fb.shields >= 4);
    assert.ok(!fb.summaryVi.toLowerCase().includes('gemini'));
    assert.ok(!fb.summaryVi.toLowerCase().includes('api key'));
  });
});
