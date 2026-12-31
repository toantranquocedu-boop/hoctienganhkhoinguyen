import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import {
  CONNECTED_SPEECH_ITEMS,
  ED_ENDING_GROUPS,
  INTONATION_PATTERNS,
  IPA_PHONEMES,
  MINIMAL_PAIRS,
  SENTENCE_STRESS_ITEMS,
  SHADOWING_DRILLS,
  SILENT_LETTER_ITEMS,
  STRESS_RULES,
  S_ENDING_GROUPS,
  TRUSTED_REFERENCES,
} from './pronunciation.ts';

describe('pronunciation dataset (British English RP)', () => {
  it('contains exactly 44 unique IPA phonemes split into 7 short, 5 long, 8 diphthongs, and 24 consonants', () => {
    assert.equal(IPA_PHONEMES.length, 44);
    const shortVowels = IPA_PHONEMES.filter((p) => p.category === 'short-vowel');
    const longVowels = IPA_PHONEMES.filter((p) => p.category === 'long-vowel');
    const diphthongs = IPA_PHONEMES.filter((p) => p.category === 'diphthong');
    const consonants = IPA_PHONEMES.filter((p) => p.category === 'consonant');

    assert.equal(shortVowels.length, 7);
    assert.equal(longVowels.length, 5);
    assert.equal(diphthongs.length, 8);
    assert.equal(consonants.length, 24);

    assert.equal(new Set(IPA_PHONEMES.map((p) => p.id)).size, 44);
    assert.equal(new Set(IPA_PHONEMES.map((p) => p.symbol)).size, 44);

    for (const p of IPA_PHONEMES) {
      assert.ok(p.howToVi.trim().length > 10, `Missing howToVi for ${p.id}`);
      assert.equal(p.examples.length, 3, `Expected 3 examples for ${p.id}`);
      for (const ex of p.examples) {
        assert.ok(ex.word.trim().length > 0);
        assert.ok(ex.ipa.startsWith('/') && ex.ipa.endsWith('/'), `Invalid IPA ${ex.ipa}`);
        assert.ok(ex.meaningVi.trim().length > 0);
      }
    }
  });

  it('includes valid HTTPS authoritative references with guides', () => {
    assert.ok(TRUSTED_REFERENCES.length >= 6);
    for (const ref of TRUSTED_REFERENCES) {
      assert.ok(ref.url.startsWith('https://'), `Invalid URL ${ref.url}`);
      assert.ok(ref.org.trim().length > 0);
      assert.ok(ref.titleVi.trim().length > 0);
      assert.ok(ref.focusVi.trim().length > 0);
      assert.ok(ref.howToUseVi.trim().length > 0);
    }
  });

  it('provides complete intonation, stress, endings, connected speech, silent letters, minimal pairs, and shadowing data', () => {
    assert.ok(INTONATION_PATTERNS.length >= 4);
    assert.ok(STRESS_RULES.length >= 5);
    assert.ok(SENTENCE_STRESS_ITEMS.length >= 3);
    assert.equal(ED_ENDING_GROUPS.length, 3);
    assert.equal(S_ENDING_GROUPS.length, 3);
    assert.ok(CONNECTED_SPEECH_ITEMS.length >= 5);
    assert.ok(SILENT_LETTER_ITEMS.length >= 8);
    assert.ok(MINIMAL_PAIRS.length >= 8);
    assert.ok(SHADOWING_DRILLS.length >= 5);

    for (const rule of STRESS_RULES) {
      for (const ex of rule.examples) {
        assert.ok(
          ex.stressedIndex >= 0 && ex.stressedIndex < ex.syllables.length,
          `Out-of-bounds stressedIndex for ${ex.word}`
        );
      }
    }
  });
});
