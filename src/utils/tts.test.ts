import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import {
  isBritishVoice,
  prepareTextForBritishTTS,
  selectBestBritishVoice,
  type VoiceLike,
} from './tts';

describe('British English (en-GB) voice selection', () => {
  const sampleVoices: VoiceLike[] = [
    { name: 'Google US English', lang: 'en-US' },
    { name: 'Google UK English Female', lang: 'en-GB' },
    { name: 'Google UK English Male', lang: 'en-GB' },
    { name: 'Microsoft Zira - English (United States)', lang: 'en-US' },
  ];

  it('prefers en-GB voices over en-US voices', () => {
    const res = selectBestBritishVoice(sampleVoices, 'Narrator');
    assert.equal(res.isBritish, true);
    assert.equal(res.voice?.lang, 'en-GB');
    assert.equal(res.voice?.name, 'Google UK English Female');
  });

  it('does NOT match "female" when selecting a male speaker voice (regression test)', () => {
    const man = selectBestBritishVoice(sampleVoices, 'Man');
    const boy = selectBestBritishVoice(sampleVoices, 'Boy');
    assert.equal(man.voice?.name, 'Google UK English Male');
    assert.equal(boy.voice?.name, 'Google UK English Male');
  });

  it('recognizes Android en_GB underscore locale tags as British English', () => {
    const androidVoices: VoiceLike[] = [
      { name: 'English United Kingdom', lang: 'en_GB' },
      { name: 'English United States', lang: 'en_US' },
    ];
    assert.equal(isBritishVoice(androidVoices[0]), true);
    const res = selectBestBritishVoice(androidVoices, 'Woman');
    assert.equal(res.isBritish, true);
    assert.equal(res.voice?.lang, 'en_GB');
  });

  it('prioritizes natural/online UK voices when available', () => {
    const edgeVoices: VoiceLike[] = [
      { name: 'Microsoft Hazel - English (United Kingdom)', lang: 'en-GB' },
      { name: 'Microsoft Libby Online (Natural) - English (United Kingdom)', lang: 'en-GB' },
      { name: 'Microsoft George - English (United Kingdom)', lang: 'en-GB' },
      { name: 'Microsoft Ryan Online (Natural) - English (United Kingdom)', lang: 'en-GB' },
    ];
    const female = selectBestBritishVoice(edgeVoices, 'Woman');
    const male = selectBestBritishVoice(edgeVoices, 'Man');
    assert.equal(female.quality, 'uk-neural');
    assert.equal(female.voice?.name, 'Microsoft Libby Online (Natural) - English (United Kingdom)');
    assert.equal(male.voice?.name, 'Microsoft Ryan Online (Natural) - English (United Kingdom)');
  });

  it('falls back gracefully when device has no en-GB voice', () => {
    const usOnly: VoiceLike[] = [{ name: 'Samantha', lang: 'en-US' }];
    const res = selectBestBritishVoice(usOnly, 'Narrator');
    assert.equal(res.isBritish, false);
    assert.equal(res.quality, 'en-fallback');
    assert.equal(res.voice?.name, 'Samantha');
  });
});

describe('British English TTS text normalization', () => {
  it('converts hyphenated letter-by-letter spellings into paused letters', () => {
    assert.equal(
      prepareTextForBritishTTS('It is Mr B-A-K-E-R. Baker.'),
      'It is Mr B, A, K, E, R. Baker.'
    );
    assert.equal(
      prepareTextForBritishTTS('It is called the Crown Hotel. That is C-R-O-W-N.'),
      'It is called the Crown Hotel. That is C, R, O, W, N.'
    );
    assert.equal(
      prepareTextForBritishTTS('That is F-R-O-S-T.'),
      'That is F, R, O, S, T.'
    );
  });

  it('leaves normal hyphenated words untouched', () => {
    assert.equal(
      prepareTextForBritishTTS('He got a stomach-ache after twenty-five sweets.'),
      'He got a stomach-ache after twenty-five sweets.'
    );
  });

  it('normalizes British pounds and p.m./a.m. time markers', () => {
    assert.equal(
      prepareTextForBritishTTS('Each ticket costs £7 at 4:30 p.m.'),
      'Each ticket costs 7 pounds at 4:30 p m'
    );
    assert.equal(prepareTextForBritishTTS('Only £1 for a postcard.'), 'Only 1 pound for a postcard.');
  });
});
