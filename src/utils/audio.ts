import type { AudioLine } from '../types';
import {
  prepareTextForBritishTTS,
  selectBestBritishVoice,
  type BritishVoiceSelection,
} from './tts';

export { prepareTextForBritishTTS, selectBestBritishVoice };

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

/* --- Web Speech API British English (en-GB) TTS Engine --- */

let activeSequenceId = 0;
let cachedVoices: SpeechSynthesisVoice[] = [];
let voicesListenerAttached = false;

function refreshVoices(): SpeechSynthesisVoice[] {
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) return [];
  const current = window.speechSynthesis.getVoices();
  if (current.length > 0) {
    cachedVoices = current;
  }
  if (!voicesListenerAttached) {
    voicesListenerAttached = true;
    try {
      window.speechSynthesis.addEventListener?.('voiceschanged', () => {
        const next = window.speechSynthesis.getVoices();
        if (next.length > 0) cachedVoices = next;
      });
    } catch {
      // Older Safari fallback
      window.speechSynthesis.onvoiceschanged = () => {
        const next = window.speechSynthesis.getVoices();
        if (next.length > 0) cachedVoices = next;
      };
    }
  }
  return cachedVoices;
}

// Pre-warm voices on module load in browser
if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
  refreshVoices();
}

function ensureVoicesReady(timeoutMs = 320): Promise<SpeechSynthesisVoice[]> {
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) {
    return Promise.resolve([]);
  }
  const immediate = refreshVoices();
  if (immediate.length > 0) return Promise.resolve(immediate);

  return new Promise((resolve) => {
    let settled = false;
    const finish = () => {
      if (settled) return;
      settled = true;
      resolve(refreshVoices());
    };
    const timer = window.setTimeout(finish, timeoutMs);
    const handler = () => {
      window.clearTimeout(timer);
      window.speechSynthesis.removeEventListener?.('voiceschanged', handler);
      finish();
    };
    window.speechSynthesis.addEventListener?.('voiceschanged', handler);
  });
}

export function getBritishVoiceStatus(
  speaker: AudioLine['speaker'] = 'Narrator'
): BritishVoiceSelection<SpeechSynthesisVoice> {
  const voices = refreshVoices();
  return selectBestBritishVoice(voices, speaker);
}

function getPitch(speaker: AudioLine['speaker'], hasDistinctGenderVoice: boolean): number {
  switch (speaker) {
    case 'Girl':
      return hasDistinctGenderVoice ? 1.12 : 1.18;
    case 'Boy':
      return hasDistinctGenderVoice ? 1.06 : 1.08;
    case 'Woman':
      return 1.02;
    case 'Man':
      return hasDistinctGenderVoice ? 0.94 : 0.88;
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
  const wasSpeaking = window.speechSynthesis.speaking || window.speechSynthesis.pending;
  stopSpeech();
  const seqId = activeSequenceId;

  const run = async () => {
    const voices = await ensureVoicesReady();
    if (seqId !== activeSequenceId) return;

    const prepared = prepareTextForBritishTTS(text);
    const utter = new SpeechSynthesisUtterance(prepared);
    const selection = selectBestBritishVoice(voices, speaker);
    if (selection.voice) utter.voice = selection.voice;
    utter.lang = selection.isBritish ? 'en-GB' : selection.voice?.lang || 'en-GB';
    utter.rate = Math.max(0.65, Math.min(1.25, rate));
    utter.pitch = getPitch(speaker, Boolean(selection.voice));
    window.speechSynthesis.speak(utter);
  };

  if (wasSpeaking) {
    window.setTimeout(run, 45);
  } else {
    void run();
  }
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
  const wasSpeaking = window.speechSynthesis.speaking || window.speechSynthesis.pending;
  stopSpeech();
  const seqId = activeSequenceId;
  const rate = options.rate ?? 0.92;
  let idx = options.startIndex ?? 0;

  const startSequence = async () => {
    const voices = await ensureVoicesReady();
    if (seqId !== activeSequenceId) return;

    const playNext = () => {
      if (seqId !== activeSequenceId) return;
      if (idx >= lines.length) {
        options.onLineChange?.(-1);
        options.onComplete?.();
        return;
      }
      const line = lines[idx];
      options.onLineChange?.(idx);

      const prepared = prepareTextForBritishTTS(line.text);
      const utter = new SpeechSynthesisUtterance(prepared);
      const selection = selectBestBritishVoice(voices, line.speaker);
      if (selection.voice) utter.voice = selection.voice;
      utter.lang = selection.isBritish ? 'en-GB' : selection.voice?.lang || 'en-GB';
      utter.rate = line.speaker === 'Narrator' ? Math.max(0.7, rate * 0.95) : rate;
      utter.pitch = getPitch(line.speaker, Boolean(selection.voice));

      utter.onend = () => {
        if (seqId !== activeSequenceId) return;
        idx += 1;
        window.setTimeout(playNext, line.speaker === 'Narrator' ? 460 : 300);
      };
      utter.onerror = () => {
        if (seqId !== activeSequenceId) return;
        options.onLineChange?.(-1);
        options.onComplete?.();
      };
      window.speechSynthesis.speak(utter);
    };

    playNext();
  };

  if (wasSpeaking) {
    window.setTimeout(startSequence, 45);
  } else {
    void startSequence();
  }
}
