import type { AudioLine } from '../types';

export interface VoiceLike {
  name: string;
  lang: string;
  localService?: boolean;
  default?: boolean;
}

export interface BritishVoiceSelection<T extends VoiceLike = VoiceLike> {
  voice: T | null;
  isBritish: boolean;
  quality: 'uk-neural' | 'uk-standard' | 'en-fallback' | 'none';
}

const FEMALE_UK_PREFERRED = [
  'microsoft libby online',
  'microsoft sonia online',
  'microsoft maisie online',
  'google uk english female',
  'serena',
  'kate',
  'martha',
  'stephanie',
  'microsoft hazel',
  'microsoft susan',
  'libby',
  'sonia',
  'hazel',
  'susan',
];

const MALE_UK_PREFERRED = [
  'microsoft ryan online',
  'microsoft alfie online',
  'microsoft thomas online',
  'google uk english male',
  'daniel',
  'arthur',
  'oliver',
  'malcolm',
  'microsoft george',
  'ryan',
  'george',
];

const NARRATOR_UK_PREFERRED = [
  'microsoft sonia online',
  'microsoft libby online',
  'google uk english female',
  'serena',
  'kate',
  'daniel',
  'microsoft hazel',
  'microsoft george',
  'google uk english male',
];

export function normalizeLangTag(lang: string): string {
  return (lang || '').trim().toLowerCase().replace(/_/g, '-');
}

export function isBritishVoice(voice: VoiceLike): boolean {
  const norm = normalizeLangTag(voice.lang);
  if (norm === 'en-gb' || norm.startsWith('en-gb-')) return true;
  const name = voice.name.toLowerCase();
  return (
    name.includes('uk english') ||
    name.includes('english (united kingdom)') ||
    name.includes('english (uk)') ||
    name.includes('british')
  );
}

function isClearlyFemaleName(name: string): boolean {
  const lower = name.toLowerCase();
  if (/\bfemale\b/.test(lower)) return true;
  return [
    'libby',
    'sonia',
    'maisie',
    'hazel',
    'susan',
    'serena',
    'kate',
    'martha',
    'stephanie',
    'samantha',
    'victoria',
    'zira',
    'aria',
    'jenny',
    'karen',
  ].some((k) => lower.includes(k));
}

function isClearlyMaleName(name: string): boolean {
  const lower = name.toLowerCase();
  // Explicitly guard against "female" containing the substring "male"
  if (/\bfemale\b/.test(lower)) return false;
  if (/\bmale\b/.test(lower)) return true;
  return [
    'ryan',
    'alfie',
    'thomas',
    'george',
    'daniel',
    'arthur',
    'oliver',
    'malcolm',
    'david',
    'mark',
    'guy',
    'alex',
  ].some((k) => lower.includes(k));
}

function findByPriority<T extends VoiceLike>(pool: T[], rankedPatterns: string[]): T | undefined {
  for (const pattern of rankedPatterns) {
    const found = pool.find((v) => v.name.toLowerCase().includes(pattern));
    if (found) return found;
  }
  return undefined;
}

/**
 * Selects the highest-quality British English (en-GB) voice available for the given speaker.
 * Fixes the classic `.includes('male')` matching `'female'` bug and supports both `en-GB` and `en_GB`.
 */
export function selectBestBritishVoice<T extends VoiceLike>(
  voices: T[],
  speaker: AudioLine['speaker']
): BritishVoiceSelection<T> {
  if (!voices.length) {
    return { voice: null, isBritish: false, quality: 'none' };
  }

  const ukVoices = voices.filter(isBritishVoice);
  const isBritish = ukVoices.length > 0;

  // Prefer Commonwealth/British-adjacent English before US if en-GB is missing on the device
  const enCommonwealth = voices.filter((v) => {
    const n = normalizeLangTag(v.lang);
    return n.startsWith('en-au') || n.startsWith('en-nz') || n.startsWith('en-ie');
  });
  const enAny = voices.filter((v) => normalizeLangTag(v.lang).startsWith('en'));

  const pool = ukVoices.length ? ukVoices : enCommonwealth.length ? enCommonwealth : enAny;
  if (!pool.length) {
    return { voice: null, isBritish: false, quality: 'none' };
  }

  let picked: T | undefined;

  if (speaker === 'Woman' || speaker === 'Girl') {
    picked =
      findByPriority(pool, FEMALE_UK_PREFERRED) ||
      pool.find((v) => isClearlyFemaleName(v.name)) ||
      pool[0];
  } else if (speaker === 'Man' || speaker === 'Boy') {
    picked =
      findByPriority(pool, MALE_UK_PREFERRED) ||
      pool.find((v) => isClearlyMaleName(v.name)) ||
      pool.find((v) => !isClearlyFemaleName(v.name)) ||
      pool[pool.length > 1 ? 1 : 0];
  } else {
    picked = findByPriority(pool, NARRATOR_UK_PREFERRED) || pool[0];
  }

  const lowerName = (picked?.name || '').toLowerCase();
  const isNeural =
    isBritish &&
    (lowerName.includes('online') ||
      lowerName.includes('natural') ||
      lowerName.includes('google uk') ||
      lowerName.includes('serena') ||
      lowerName.includes('daniel'));

  return {
    voice: picked ?? null,
    isBritish,
    quality: !picked ? 'none' : isNeural ? 'uk-neural' : isBritish ? 'uk-standard' : 'en-fallback',
  };
}

/**
 * Prepares Cambridge Flyers text for clean British English Web Speech synthesis.
 * Keeps on-screen transcripts untouched while ensuring spelled-out words (B-A-K-E-R),
 * British currency (£7), and times (4:30 p.m.) are pronounced clearly and naturally.
 */
export function prepareTextForBritishTTS(text: string): string {
  let out = text.trim();

  // Convert hyphenated letter spellings like "B-A-K-E-R" or "C-R-O-W-N" into clearly paused letters.
  // Avoids TTS saying "B dash A dash..." or slurring letters into a single word.
  out = out.replace(/\b([A-Z](?:-[A-Z]){2,})\b/g, (match) => {
    const letters = match.split('-');
    return letters.join(', ');
  });

  // British currency: £12 -> "12 pounds", £1 -> "1 pound"
  out = out.replace(/£(\d+(?:\.\d+)?)/g, (_, num: string) => {
    return num === '1' ? '1 pound' : `${num} pounds`;
  });

  // Normalize "p.m." / "a.m." for crisp pronunciation across TTS engines
  out = out.replace(/\bp\.m\./gi, 'p m').replace(/\ba\.m\./gi, 'a m');

  return out;
}
