import type { AudioLine } from '../types';

let audioCtx: AudioContext | null = null;

function getAudioContext(): AudioContext | null {
  if (typeof window === 'undefined') return null;
  if (!audioCtx) {
    const AudioContextClass =
      window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (AudioContextClass) {
      audioCtx = new AudioContextClass();
    }
  }
  if (audioCtx && audioCtx.state === 'suspended') {
    audioCtx.resume().catch(() => {});
  }
  return audioCtx;
}

function playTone(
  freq: number,
  duration: number,
  type: OscillatorType = 'sine',
  volume = 0.08,
  delay = 0,
  endFreq?: number
) {
  const ctx = getAudioContext();
  if (!ctx) return;
  const now = ctx.currentTime + delay;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.type = type;
  osc.frequency.setValueAtTime(freq, now);
  if (endFreq) {
    osc.frequency.exponentialRampToValueAtTime(endFreq, now + duration);
  }
  gain.gain.setValueAtTime(0.0001, now);
  gain.gain.linearRampToValueAtTime(volume, now + 0.015);
  gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);
  osc.connect(gain);
  gain.connect(ctx.destination);
  osc.start(now);
  osc.stop(now + duration + 0.02);
}

export const sfx = {
  click(enabled = true) {
    if (!enabled) return;
    playTone(540, 0.06, 'triangle', 0.06, 0, 720);
  },
  correct(enabled = true) {
    if (!enabled) return;
    playTone(523.25, 0.12, 'triangle', 0.09, 0);
    playTone(659.25, 0.14, 'triangle', 0.09, 0.08);
    playTone(783.99, 0.22, 'triangle', 0.1, 0.16);
  },
  wrong(enabled = true) {
    if (!enabled) return;
    playTone(260, 0.15, 'sawtooth', 0.05, 0, 210);
    playTone(195, 0.22, 'sawtooth', 0.05, 0.12, 160);
  },
  coin(enabled = true) {
    if (!enabled) return;
    playTone(987.77, 0.09, 'sine', 0.08, 0);
    playTone(1318.51, 0.18, 'sine', 0.08, 0.07);
  },
  fanfare(enabled = true) {
    if (!enabled) return;
    playTone(523.25, 0.16, 'triangle', 0.09, 0);
    playTone(659.25, 0.16, 'triangle', 0.09, 0.12);
    playTone(783.99, 0.16, 'triangle', 0.09, 0.24);
    playTone(1046.5, 0.38, 'triangle', 0.11, 0.36);
  },
  pop(enabled = true) {
    if (!enabled) return;
    playTone(420, 0.07, 'sine', 0.07, 0, 760);
  },
  flip(enabled = true) {
    if (!enabled) return;
    playTone(320, 0.08, 'sine', 0.05, 0, 520);
  },
};

/* --- Web Speech API TTS Engine --- */

let activeSequenceId = 0;

function pickVoice(speaker: AudioLine['speaker']): SpeechSynthesisVoice | null {
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) return null;
  const voices = window.speechSynthesis.getVoices();
  if (!voices.length) return null;

  const enGB = voices.filter((v) => v.lang.toLowerCase().startsWith('en-gb'));
  const enUS = voices.filter((v) => v.lang.toLowerCase().startsWith('en-us'));
  const enAny = voices.filter((v) => v.lang.toLowerCase().startsWith('en'));
  const pool = enGB.length ? enGB : enUS.length ? enUS : enAny;
  if (!pool.length) return null;

  const findMatch = (keywords: string[]) =>
    pool.find((v) => keywords.some((k) => v.name.toLowerCase().includes(k)));

  if (speaker === 'Woman' || speaker === 'Girl') {
    return (
      findMatch(['female', 'hazel', 'libby', 'sonia', 'susan', 'serena', 'zira', 'samantha', 'victoria', 'google uk english female']) ||
      pool[0]
    );
  }
  if (speaker === 'Man' || speaker === 'Boy') {
    return (
      findMatch(['male', 'george', 'ryan', 'daniel', 'david', 'mark', 'google uk english male']) ||
      pool[pool.length > 1 ? 1 : 0]
    );
  }
  return findMatch(['google uk english female', 'libby', 'sonia', 'samantha', 'zira']) || pool[0];
}

function getPitch(speaker: AudioLine['speaker']): number {
  switch (speaker) {
    case 'Girl':
      return 1.24;
    case 'Boy':
      return 1.12;
    case 'Woman':
      return 1.05;
    case 'Man':
      return 0.88;
    default:
      return 1.0;
  }
}

export function stopSpeech() {
  activeSequenceId += 1;
  if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
    window.speechSynthesis.cancel();
  }
}

export function isSpeechSupported(): boolean {
  return typeof window !== 'undefined' && 'speechSynthesis' in window;
}

export function speakWord(text: string, rate = 0.92, speaker: AudioLine['speaker'] = 'Narrator') {
  if (!isSpeechSupported()) return;
  stopSpeech();
  const utter = new SpeechSynthesisUtterance(text);
  const voice = pickVoice(speaker);
  if (voice) utter.voice = voice;
  utter.lang = voice?.lang || 'en-GB';
  utter.rate = rate;
  utter.pitch = getPitch(speaker);
  window.speechSynthesis.speak(utter);
}

export function speakDialogue(
  lines: AudioLine[],
  options: {
    rate?: number;
    startIndex?: number;
    onLineChange?: (index: number) => void;
    onComplete?: () => void;
    onError?: () => void;
  } = {}
) {
  if (!isSpeechSupported()) {
    options.onError?.();
    return;
  }
  stopSpeech();
  const seqId = activeSequenceId;
  const rate = options.rate ?? 0.95;
  let idx = options.startIndex ?? 0;

  const playNext = () => {
    if (seqId !== activeSequenceId) return;
    if (idx >= lines.length) {
      options.onLineChange?.(-1);
      options.onComplete?.();
      return;
    }
    const line = lines[idx];
    options.onLineChange?.(idx);
    const utter = new SpeechSynthesisUtterance(line.text);
    const voice = pickVoice(line.speaker);
    if (voice) utter.voice = voice;
    utter.lang = voice?.lang || 'en-GB';
    utter.rate = line.speaker === 'Narrator' ? Math.max(0.7, rate * 0.96) : rate;
    utter.pitch = getPitch(line.speaker);

    utter.onend = () => {
      if (seqId !== activeSequenceId) return;
      idx += 1;
      setTimeout(playNext, line.speaker === 'Narrator' ? 420 : 280);
    };
    utter.onerror = () => {
      if (seqId !== activeSequenceId) return;
      options.onLineChange?.(-1);
      options.onComplete?.();
    };
    window.speechSynthesis.speak(utter);
  };

  playNext();
}
