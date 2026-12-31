import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  AlertCircle,
  AudioLines,
  BookMarked,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Ear,
  ExternalLink,
  Headphones,
  Lightbulb,
  ListChecks,
  Mic,
  Play,
  RotateCcw,
  Shuffle,
  Snail,
  Sparkles,
  Square,
  Volume2,
  XCircle,
} from 'lucide-react';
import type { AppRoute, AppState } from '../types';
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
  type ContourType,
  type PhonemeCategory,
  type PhonemeEntry,
} from '../data/pronunciation';
import {
  getBritishVoiceStatus,
  sfx,
  speakWord,
  stopSpeech,
} from '../utils/audio';
import { getSpeechRecognitionCtor } from '../utils/aiCoach';
import { PronunciationExercises } from '../components/PronunciationExercises';
import { TOTAL_PRONUNCIATION_EXERCISES } from '../data/pronunciationExercises';
import { QUICK_PRONUNCIATION_TIPS } from '../utils/pronunciationHints';

interface PronunciationPageProps {
  state: AppState;
  onNavigate?: (route: AppRoute) => void;
}

type StudioTab = 'ipa' | 'intonation' | 'endings' | 'drills' | 'exercises' | 'refs';
type IpaFilter = 'all' | PhonemeCategory | 'tricky';
type EndingMode = 'ed' | 's';

interface EndingQuizQuestion {
  word: string;
  ipa: string;
  meaningVi: string;
  answer: string;
  ruleVi: string;
}

function buildEndingPool(mode: EndingMode): EndingQuizQuestion[] {
  const groups = mode === 'ed' ? ED_ENDING_GROUPS : S_ENDING_GROUPS;
  return groups.flatMap((g) =>
    g.examples.map((ex) => ({
      word: ex.word,
      ipa: ex.ipa,
      meaningVi: ex.meaningVi,
      answer: g.sound,
      ruleVi: g.ruleVi,
    }))
  );
}

/** Crisp SVG pitch contour curve showing British English intonation direction */
const PitchContourSvg: React.FC<{ contour: ContourType; compact?: boolean }> = ({
  contour,
  compact = false,
}) => {
  const w = compact ? 150 : 220;
  const h = compact ? 42 : 58;

  const paths: Record<ContourType, { d: string; arrow: string; color: string; dots: [number, number][] }> = {
    fall: {
      d: `M 14 ${h * 0.42} C ${w * 0.4} ${h * 0.32}, ${w * 0.62} ${h * 0.32}, ${w - 20} ${h * 0.78}`,
      arrow: `M ${w - 27} ${h * 0.74} L ${w - 19} ${h * 0.8} L ${w - 16} ${h * 0.68}`,
      color: '#38BDF8',
      dots: [
        [w * 0.6, h * 0.34],
        [w - 20, h * 0.78],
      ],
    },
    rise: {
      d: `M 14 ${h * 0.72} C ${w * 0.42} ${h * 0.7}, ${w * 0.66} ${h * 0.56}, ${w - 20} ${h * 0.22}`,
      arrow: `M ${w - 28} ${h * 0.26} L ${w - 19} ${h * 0.21} L ${w - 17} ${h * 0.32}`,
      color: '#FBBF24',
      dots: [
        [w * 0.48, h * 0.67],
        [w - 20, h * 0.22],
      ],
    },
    list: {
      d: `M 12 ${h * 0.68} Q ${w * 0.2} ${h * 0.62}, ${w * 0.3} ${h * 0.28} M ${w * 0.38} ${h * 0.66} Q ${w * 0.48} ${h * 0.6}, ${w * 0.58} ${h * 0.28} M ${w * 0.66} ${h * 0.36} Q ${w * 0.8} ${h * 0.52}, ${w - 16} ${h * 0.78}`,
      arrow: `M ${w - 23} ${h * 0.74} L ${w - 15} ${h * 0.79} L ${w - 13} ${h * 0.68}`,
      color: '#34D399',
      dots: [
        [w * 0.3, h * 0.28],
        [w * 0.58, h * 0.28],
        [w - 16, h * 0.78],
      ],
    },
    'rise-fall': {
      d: `M 14 ${h * 0.68} Q ${w * 0.32} ${h * 0.2}, ${w * 0.48} ${h * 0.26} Q ${w * 0.72} ${h * 0.38}, ${w - 18} ${h * 0.78}`,
      arrow: `M ${w - 25} ${h * 0.74} L ${w - 17} ${h * 0.79} L ${w - 15} ${h * 0.68}`,
      color: '#A78BFA',
      dots: [
        [w * 0.42, h * 0.25],
        [w - 18, h * 0.78],
      ],
    },
    'fall-rise': {
      d: `M 14 ${h * 0.28} Q ${w * 0.36} ${h * 0.78}, ${w * 0.54} ${h * 0.74} Q ${w * 0.74} ${h * 0.64}, ${w - 18} ${h * 0.24}`,
      arrow: `M ${w - 26} ${h * 0.28} L ${w - 17} ${h * 0.23} L ${w - 15} ${h * 0.34}`,
      color: '#FB7185',
      dots: [
        [w * 0.5, h * 0.74],
        [w - 18, h * 0.24],
      ],
    },
  };

  const cfg = paths[contour];

  return (
    <svg
      viewBox={`0 0 ${w} ${h}`}
      className={compact ? 'w-[138px] h-[38px] shrink-0' : 'w-full max-w-[220px] h-[54px]'}
      aria-hidden="true"
    >
      {/* Quiet baseline guides */}
      <line x1="8" y1={h * 0.22} x2={w - 8} y2={h * 0.22} stroke="rgba(148,163,184,0.16)" strokeDasharray="3 4" />
      <line x1="8" y1={h * 0.52} x2={w - 8} y2={h * 0.52} stroke="rgba(148,163,184,0.22)" />
      <line x1="8" y1={h * 0.8} x2={w - 8} y2={h * 0.8} stroke="rgba(148,163,184,0.16)" strokeDasharray="3 4" />
      {/* Pitch path */}
      <path
        d={cfg.d}
        fill="none"
        stroke={cfg.color}
        strokeWidth={3}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d={cfg.arrow}
        fill="none"
        stroke={cfg.color}
        strokeWidth={2.8}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {cfg.dots.map(([cx, cy], idx) => (
        <circle key={idx} cx={cx} cy={cy} r={3.4} fill="#090E1E" stroke={cfg.color} strokeWidth={2.2} />
      ))}
    </svg>
  );
};

function highlightSilentWord(word: string, silent: string): React.ReactNode {
  const letters = silent
    .split(',')
    .map((s) => s.trim().toLowerCase())
    .filter(Boolean);

  // Match contiguous silent groups (like "gh", "k") accurately
  const lower = word.toLowerCase();
  const silentIndices = new Set<number>();
  for (const grp of letters) {
    const idx = grp.length > 1 ? lower.indexOf(grp) : lower.lastIndexOf(grp);
    if (grp === 'k' && lower.startsWith('kn')) {
      silentIndices.add(0);
    } else if (grp === 'w' && lower.startsWith('wr')) {
      silentIndices.add(0);
    } else if (grp === 'h' && lower.startsWith('h')) {
      silentIndices.add(0);
    } else if (grp === 's' && lower.includes('is')) {
      silentIndices.add(lower.indexOf('s'));
    } else if (idx !== -1) {
      for (let i = idx; i < idx + grp.length; i++) silentIndices.add(i);
    }
  }

  return word.split('').map((ch, idx) =>
    silentIndices.has(idx) ? (
      <span
        key={idx}
        className="text-rose-300/85 line-through decoration-rose-400/90 decoration-2"
        title="Chữ cái câm (không đọc)"
      >
        {ch}
      </span>
    ) : (
      <span key={idx}>{ch}</span>
    )
  );
}

function normalizeWords(text: string): string[] {
  return text
    .toLowerCase()
    .replace(/[^a-z'\s]/g, ' ')
    .split(/\s+/)
    .filter(Boolean);
}

function computeWordMatch(target: string, spoken: string) {
  const targetWords = normalizeWords(target);
  const spokenSet = new Set(normalizeWords(spoken));
  if (!targetWords.length) return { matched: 0, total: 0, pct: 0, details: [] as { word: string; hit: boolean }[] };
  const details = targetWords.map((w) => ({ word: w, hit: spokenSet.has(w) }));
  const matched = details.filter((d) => d.hit).length;
  return { matched, total: targetWords.length, pct: Math.round((matched / targetWords.length) * 100), details };
}

export const PronunciationPage: React.FC<PronunciationPageProps> = ({ state }) => {
  const isVi = state.profile.language === 'vi';
  const soundOn = state.profile.soundEnabled;

  const [activeTab, setActiveTab] = useState<StudioTab>('ipa');
  const [showQuickTips, setShowQuickTips] = useState<boolean>(false);
  const [speechRate, setSpeechRate] = useState<number>(state.profile.audioRate || 0.92);
  const [voiceInfo] = useState(() => getBritishVoiceStatus('Narrator'));

  // Tab 1: 44 IPA state
  const [ipaFilter, setIpaFilter] = useState<IpaFilter>('all');
  const [selectedPhonemeId, setSelectedPhonemeId] = useState<string>(IPA_PHONEMES[0].id);

  // Tab 3: Endings mini-quiz state
  const [endingMode, setEndingMode] = useState<EndingMode>('ed');
  const [endingPoolIdx, setEndingPoolIdx] = useState<number>(0);
  const [endingChoice, setEndingChoice] = useState<string | null>(null);
  const [endingStats, setEndingStats] = useState({ correct: 0, total: 0, streak: 0 });

  // Tab 4: Minimal pairs ear quiz state
  const [mpPairIdx, setMpPairIdx] = useState<number>(0);
  const [mpTargetSide, setMpTargetSide] = useState<'A' | 'B'>('A');
  const [mpPickedSide, setMpPickedSide] = useState<'A' | 'B' | null>(null);
  const [mpStats, setMpStats] = useState({ correct: 0, total: 0, streak: 0 });

  // Tab 4: Shadowing studio state (real MediaRecorder + optional en-GB SpeechRecognition)
  const [drillIdx, setDrillIdx] = useState<number>(0);
  const [isRecording, setIsRecording] = useState<boolean>(false);
  const [recordSeconds, setRecordSeconds] = useState<number>(0);
  const [recordedUrl, setRecordedUrl] = useState<string | null>(null);
  const [micError, setMicError] = useState<string | null>(null);
  const [transcript, setTranscript] = useState<string>('');
  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const mediaStreamRef = useRef<MediaStream | null>(null);
  const chunksRef = useRef<Blob[]>([]);
  const timerRef = useRef<number | null>(null);
  const recRef = useRef<{ stop: () => void } | null>(null);
  const recordedUrlRef = useRef<string | null>(null);

  useEffect(() => {
    recordedUrlRef.current = recordedUrl;
  }, [recordedUrl]);

  const stopAllMedia = () => {
    if (timerRef.current) {
      window.clearInterval(timerRef.current);
      timerRef.current = null;
    }
    try {
      recRef.current?.stop();
    } catch {
      // ignore
    }
    recRef.current = null;
    if (mediaRecorderRef.current && mediaRecorderRef.current.state !== 'inactive') {
      try {
        mediaRecorderRef.current.stop();
      } catch {
        // ignore
      }
    }
    mediaRecorderRef.current = null;
    if (mediaStreamRef.current) {
      mediaStreamRef.current.getTracks().forEach((t) => t.stop());
      mediaStreamRef.current = null;
    }
    setIsRecording(false);
  };

  useEffect(() => {
    return () => {
      stopSpeech();
      stopAllMedia();
      if (recordedUrlRef.current) {
        URL.revokeObjectURL(recordedUrlRef.current);
      }
    };
  }, []);

  const play = (text: string, customRate?: number) => {
    speakWord(text, customRate ?? speechRate, 'Narrator');
  };

  const selectedPhoneme: PhonemeEntry = useMemo(
    () => IPA_PHONEMES.find((p) => p.id === selectedPhonemeId) || IPA_PHONEMES[0],
    [selectedPhonemeId]
  );

  const pairedPhoneme = useMemo(() => {
    if (!selectedPhoneme.pairWith) return undefined;
    return IPA_PHONEMES.find(
      (p) => p.category === 'consonant' && p.symbol === selectedPhoneme.pairWith
    );
  }, [selectedPhoneme]);

  const filteredPhonemes = useMemo(() => {
    if (ipaFilter === 'all') return IPA_PHONEMES;
    if (ipaFilter === 'tricky') return IPA_PHONEMES.filter((p) => p.trickyForVi);
    return IPA_PHONEMES.filter((p) => p.category === ipaFilter);
  }, [ipaFilter]);

  const groupedSections = useMemo(() => {
    const groups: { key: PhonemeCategory; titleVi: string; titleEn: string; items: PhonemeEntry[] }[] = [
      {
        key: 'short-vowel',
        titleVi: 'Nguyên âm đơn ngắn (7)',
        titleEn: 'Short Vowels (7)',
        items: filteredPhonemes.filter((p) => p.category === 'short-vowel'),
      },
      {
        key: 'long-vowel',
        titleVi: 'Nguyên âm đơn dài (5)',
        titleEn: 'Long Vowels (5)',
        items: filteredPhonemes.filter((p) => p.category === 'long-vowel'),
      },
      {
        key: 'diphthong',
        titleVi: 'Nguyên âm đôi (8)',
        titleEn: 'Diphthongs (8)',
        items: filteredPhonemes.filter((p) => p.category === 'diphthong'),
      },
      {
        key: 'consonant',
        titleVi: 'Phụ âm (24)',
        titleEn: 'Consonants (24)',
        items: filteredPhonemes.filter((p) => p.category === 'consonant'),
      },
    ];
    return groups.filter((g) => g.items.length > 0);
  }, [filteredPhonemes]);

  // Endings quiz derived
  const endingPool = useMemo(() => buildEndingPool(endingMode), [endingMode]);
  const currentEndingQ = endingPool[endingPoolIdx % endingPool.length];
  const endingOptions = endingMode === 'ed' ? ['/t/', '/d/', '/ɪd/'] : ['/s/', '/z/', '/ɪz/'];

  const handlePickEnding = (choice: string) => {
    if (endingChoice !== null) return;
    setEndingChoice(choice);
    const ok = choice === currentEndingQ.answer;
    if (ok) sfx.correct(soundOn);
    else sfx.wrong(soundOn);
    setEndingStats((prev) => ({
      correct: prev.correct + (ok ? 1 : 0),
      total: prev.total + 1,
      streak: ok ? prev.streak + 1 : 0,
    }));
  };

  const handleNextEnding = () => {
    sfx.click(soundOn);
    setEndingChoice(null);
    setEndingPoolIdx((prev) => (prev + 1) % endingPool.length);
  };

  const handleSwitchEndingMode = (mode: EndingMode) => {
    sfx.click(soundOn);
    setEndingMode(mode);
    setEndingPoolIdx(0);
    setEndingChoice(null);
  };

  // Minimal pairs ear quiz derived
  const currentPair = MINIMAL_PAIRS[mpPairIdx % MINIMAL_PAIRS.length];
  const activeMpWord = mpTargetSide === 'A' ? currentPair.wordA : currentPair.wordB;

  const handlePlayMpQuiz = (rate?: number) => {
    play(activeMpWord, rate);
  };

  const handlePickMp = (side: 'A' | 'B') => {
    if (mpPickedSide !== null) return;
    setMpPickedSide(side);
    const ok = side === mpTargetSide;
    if (ok) sfx.correct(soundOn);
    else sfx.wrong(soundOn);
    setMpStats((prev) => ({
      correct: prev.correct + (ok ? 1 : 0),
      total: prev.total + 1,
      streak: ok ? prev.streak + 1 : 0,
    }));
  };

  const handleNextMp = (random = false) => {
    sfx.click(soundOn);
    const nextIdx = random
      ? Math.floor(Math.random() * MINIMAL_PAIRS.length)
      : (mpPairIdx + 1) % MINIMAL_PAIRS.length;
    const nextSide: 'A' | 'B' = Math.random() < 0.5 ? 'A' : 'B';
    setMpPairIdx(nextIdx);
    setMpTargetSide(nextSide);
    setMpPickedSide(null);
    const nextWord = nextSide === 'A' ? MINIMAL_PAIRS[nextIdx].wordA : MINIMAL_PAIRS[nextIdx].wordB;
    speakWord(nextWord, speechRate, 'Narrator');
  };

  // Shadowing controls
  const activeDrill = SHADOWING_DRILLS[drillIdx];
  const matchReport = useMemo(
    () => (transcript ? computeWordMatch(activeDrill.sentence, transcript) : null),
    [activeDrill.sentence, transcript]
  );

  const resetDrillRecording = () => {
    stopAllMedia();
    if (recordedUrlRef.current) {
      URL.revokeObjectURL(recordedUrlRef.current);
      recordedUrlRef.current = null;
    }
    setRecordedUrl(null);
    setRecordSeconds(0);
    setTranscript('');
    setMicError(null);
  };

  const handleSelectDrill = (idx: number) => {
    sfx.click(soundOn);
    resetDrillRecording();
    setDrillIdx(idx);
  };

  const handleStartRecording = async () => {
    setMicError(null);
    stopSpeech();
    if (typeof navigator === 'undefined' || !navigator.mediaDevices?.getUserMedia) {
      setMicError('Trình duyệt hiện tại chưa hỗ trợ thu âm trực tiếp từ Micro.');
      return;
    }

    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      mediaStreamRef.current = stream;
      chunksRef.current = [];
      setTranscript('');
      setRecordSeconds(0);
      if (recordedUrlRef.current) {
        URL.revokeObjectURL(recordedUrlRef.current);
        recordedUrlRef.current = null;
        setRecordedUrl(null);
      }

      const recorder = new MediaRecorder(stream);
      mediaRecorderRef.current = recorder;

      recorder.ondataavailable = (ev) => {
        if (ev.data && ev.data.size > 0) chunksRef.current.push(ev.data);
      };
      recorder.onstop = () => {
        const blob = new Blob(chunksRef.current, { type: recorder.mimeType || 'audio/webm' });
        if (blob.size > 0) {
          const url = URL.createObjectURL(blob);
          setRecordedUrl(url);
        }
        if (mediaStreamRef.current) {
          mediaStreamRef.current.getTracks().forEach((t) => t.stop());
          mediaStreamRef.current = null;
        }
      };

      recorder.start();
      setIsRecording(true);
      timerRef.current = window.setInterval(() => {
        setRecordSeconds((s) => s + 1);
      }, 1000);

      // Optional en-GB speech transcript comparison
      const SpeechRec = getSpeechRecognitionCtor();
      if (SpeechRec) {
        try {
          const rec = new SpeechRec();
          rec.lang = 'en-GB';
          rec.continuous = true;
          rec.interimResults = true;
          rec.onresult = (ev) => {
            let text = '';
            for (let i = 0; i < ev.results.length; i++) {
              text += ev.results[i][0].transcript + ' ';
            }
            setTranscript(text.trim());
          };
          rec.onerror = () => {};
          rec.start();
          recRef.current = rec;
        } catch {
          // Audio playback still works even if SpeechRecognition fails
        }
      }
    } catch {
      setMicError('Chưa được cấp quyền Micro. Hãy bấm cho phép Micro trên trình duyệt rồi thử lại.');
    }
  };

  const handleStopRecording = () => {
    sfx.click(soundOn);
    stopAllMedia();
  };

  const tabs: { id: StudioTab; labelVi: string; labelEn: string; icon: React.ReactNode }[] = [
    { id: 'ipa', labelVi: '44 Âm IPA', labelEn: '44 IPA Sounds', icon: <AudioLines className="w-4 h-4" /> },
    { id: 'intonation', labelVi: 'Ngữ điệu & Trọng âm', labelEn: 'Intonation & Stress', icon: <Sparkles className="w-4 h-4" /> },
    { id: 'endings', labelVi: 'Đuôi từ & Nối âm', labelEn: 'Endings & Linking', icon: <Volume2 className="w-4 h-4" /> },
    { id: 'drills', labelVi: 'Phân biệt & Thu âm', labelEn: 'Pairs & Shadowing', icon: <Mic className="w-4 h-4" /> },
    {
      id: 'exercises',
      labelVi: `Bài tập (${TOTAL_PRONUNCIATION_EXERCISES} câu)`,
      labelEn: `Exercises (${TOTAL_PRONUNCIATION_EXERCISES})`,
      icon: <ListChecks className="w-4 h-4" />,
    },
    { id: 'refs', labelVi: 'Tài liệu chuẩn', labelEn: 'References', icon: <BookMarked className="w-4 h-4" /> },
  ];

  return (
    <main className="max-w-7xl mx-auto px-4 sm:px-6 pt-7 pb-16 space-y-6">
      {/* Studio Header */}
      <section className="glass-panel rounded-3xl p-5 sm:p-7 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-5">
        <div className="space-y-2 max-w-2xl">
          <div className="flex flex-wrap items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-amber-300">
            <Headphones className="w-4 h-4" />
            <span>{isVi ? 'Chuẩn Anh–Anh (RP · en-GB)' : 'British English Standard (RP)'}</span>
            <span className="text-slate-500">·</span>
            <span className="text-sky-300">Cambridge A2 Flyers</span>
          </div>
          <h1 className="font-display text-3xl sm:text-4xl font-extrabold text-white leading-tight">
            {isVi ? 'Phòng Luyện Phát Âm Chuẩn Anh–Anh' : 'British English Pronunciation Studio'}
          </h1>
          <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
            {isVi
              ? 'Hệ thống đầy đủ 44 âm IPA, quy tắc trọng âm, đường cong ngữ điệu câu, đuôi -ed/-s, nối âm thực tế và nguồn tài liệu BBC, British Council, Cambridge.'
              : 'All 44 RP IPA sounds, word and sentence stress, intonation contours, -ed/-s endings, connected speech, and verified BBC, British Council & Cambridge references.'}
          </p>
        </div>

        {/* Voice Status & Global Speed Control */}
        <div className="flex flex-col sm:flex-row lg:flex-col items-start sm:items-center lg:items-end gap-3 shrink-0">
          <div className="inline-flex items-center gap-1.5 rounded-xl bg-white/[0.04] border border-white/10 p-1">
            <button
              type="button"
              onClick={() => {
                sfx.click(soundOn);
                setSpeechRate(0.75);
              }}
              className={`px-3 py-1.5 rounded-lg text-xs font-extrabold inline-flex items-center gap-1.5 cursor-pointer transition-colors whitespace-nowrap shrink-0 ${
                speechRate <= 0.8
                  ? 'bg-amber-400 text-amber-950'
                  : 'text-slate-300 hover:text-white hover:bg-white/5'
              }`}
            >
              <Snail className="w-3.5 h-3.5" />
              {isVi ? '0.75× Chậm' : '0.75× Slow'}
            </button>
            <button
              type="button"
              onClick={() => {
                sfx.click(soundOn);
                setSpeechRate(0.92);
              }}
              className={`px-3 py-1.5 rounded-lg text-xs font-extrabold inline-flex items-center gap-1.5 cursor-pointer transition-colors whitespace-nowrap shrink-0 ${
                speechRate > 0.8
                  ? 'bg-sky-400 text-slate-950'
                  : 'text-slate-300 hover:text-white hover:bg-white/5'
              }`}
            >
              <Volume2 className="w-3.5 h-3.5" />
              {isVi ? '0.92× Chuẩn' : '0.92× Natural'}
            </button>
          </div>

          <div className="flex items-center gap-1.5 text-xs font-bold text-slate-300">
            {voiceInfo.isBritish ? (
              <>
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                <span>
                  {isVi ? 'Giọng đọc Anh–Anh:' : 'UK Voice:'}{' '}
                  <strong className="text-emerald-300">{voiceInfo.voice?.name || 'en-GB'}</strong>
                </span>
              </>
            ) : (
              <>
                <AlertCircle className="w-3.5 h-3.5 text-amber-400 shrink-0" />
                <span>
                  {isVi
                    ? 'Đang dùng giọng hệ thống dự phòng (ưu tiên Chrome/Edge có gói en-GB)'
                    : 'Using fallback voice (install en-GB in browser for best accent)'}
                </span>
              </>
            )}
          </div>
        </div>
      </section>

      {/* Primary Segmented Navigation */}
      <div
        className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-1"
        role="tablist"
        aria-label={isVi ? 'Các mục luyện phát âm' : 'Pronunciation sections'}
      >
        {tabs.map((tab) => {
          const active = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => {
                sfx.click(soundOn);
                setActiveTab(tab.id);
              }}
              className={`px-4 py-2.5 rounded-2xl text-sm font-extrabold inline-flex items-center gap-2 cursor-pointer transition-all whitespace-nowrap shrink-0 border ${
                active
                  ? 'bg-amber-400 text-amber-950 border-amber-300 shadow-lg shadow-amber-500/20'
                  : 'bg-[#111A33]/90 text-slate-200 border-white/10 hover:bg-[#192547] hover:text-white'
              }`}
            >
              {tab.icon}
              <span>{isVi ? tab.labelVi : tab.labelEn}</span>
            </button>
          );
        })}
      </div>

      {/* Collapsible Quick Pronunciation Tips Cheat-Sheet */}
      <div className="rounded-2xl border border-amber-300/25 bg-[#101930]/85 overflow-hidden">
        <button
          type="button"
          onClick={() => {
            sfx.click(soundOn);
            setShowQuickTips((prev) => !prev);
          }}
          aria-expanded={showQuickTips}
          className="w-full px-4 py-3 flex items-center justify-between gap-3 text-left hover:bg-white/[0.04] transition-colors cursor-pointer"
        >
          <span className="flex items-center gap-2.5 min-w-0">
            <span className="w-8 h-8 rounded-xl bg-amber-400/18 border border-amber-300/35 flex items-center justify-center shrink-0">
              <Lightbulb className="w-4 h-4 text-amber-300" />
            </span>
            <span className="min-w-0">
              <span className="block text-sm font-extrabold text-amber-200 truncate">
                {isVi
                  ? 'Mẹo & Gợi ý phát âm nhanh (Chuẩn Anh–Anh RP)'
                  : 'Quick RP Pronunciation Tips & Cheat-Sheet'}
              </span>
              <span className="block text-xs text-slate-300 truncate">
                {isVi
                  ? '4 quy tắc vàng dễ nhớ: nguyên âm dài/ngắn, trọng âm & âm câm, đuôi -ed/-s và nối âm – ngữ điệu.'
                  : '4 core rules: vowel length, stress & silent letters, -ed/-s endings, and linking & intonation.'}
              </span>
            </span>
          </span>
          <span className="inline-flex items-center gap-1 text-xs font-extrabold text-amber-300 shrink-0">
            {showQuickTips ? (isVi ? 'Thu gọn' : 'Hide') : isVi ? 'Mở mẹo' : 'Show tips'}
            {showQuickTips ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
          </span>
        </button>

        {showQuickTips && (
          <div className="px-4 pb-4 pt-1 grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-3 border-t border-white/10">
            {QUICK_PRONUNCIATION_TIPS.map((tip) => {
              const accentClass =
                tip.accent === 'sky'
                  ? 'border-sky-400/30 bg-sky-500/[0.06] text-sky-300'
                  : tip.accent === 'amber'
                  ? 'border-amber-400/30 bg-amber-500/[0.06] text-amber-300'
                  : tip.accent === 'emerald'
                  ? 'border-emerald-400/30 bg-emerald-500/[0.06] text-emerald-300'
                  : 'border-rose-400/30 bg-rose-500/[0.06] text-rose-300';
              return (
                <div
                  key={tip.id}
                  className={`rounded-2xl border p-3.5 space-y-2 ${accentClass}`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[11px] font-black uppercase tracking-wider opacity-90">
                      {isVi ? tip.badgeVi : tip.badgeEn}
                    </span>
                  </div>
                  <h3 className="text-sm font-extrabold text-white">
                    {isVi ? tip.titleVi : tip.titleEn}
                  </h3>
                  <p className="text-xs text-slate-200 leading-relaxed">
                    {isVi ? tip.summaryVi : tip.summaryEn}
                  </p>
                  <ul className="space-y-1 pt-1 border-t border-white/10">
                    {tip.examples.map((ex) => (
                      <li key={ex} className="text-[11px] font-mono font-bold text-slate-100">
                        • {ex}
                      </li>
                    ))}
                  </ul>
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* =====================================================================
          TAB 1: 44 IPA PHONEMES INTERACTIVE CHART + INSPECTOR
         ===================================================================== */}
      {activeTab === 'ipa' && (
        <section className="space-y-4">
          {/* Filter Row */}
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-2">
              {(
                [
                  { id: 'all', label: isVi ? 'Tất cả (44)' : 'All (44)' },
                  { id: 'short-vowel', label: isVi ? 'Nguyên âm ngắn (7)' : 'Short Vowels (7)' },
                  { id: 'long-vowel', label: isVi ? 'Nguyên âm dài (5)' : 'Long Vowels (5)' },
                  { id: 'diphthong', label: isVi ? 'Nguyên âm đôi (8)' : 'Diphthongs (8)' },
                  { id: 'consonant', label: isVi ? 'Phụ âm (24)' : 'Consonants (24)' },
                  { id: 'tricky', label: isVi ? 'Âm người Việt dễ sai' : 'Tricky for VI' },
                ] as { id: IpaFilter; label: string }[]
              ).map((f) => {
                const active = ipaFilter === f.id;
                return (
                  <button
                    key={f.id}
                    type="button"
                    onClick={() => {
                      sfx.click(soundOn);
                      setIpaFilter(f.id);
                    }}
                    className={`px-3 py-1.5 rounded-xl text-xs font-extrabold cursor-pointer transition-colors whitespace-nowrap shrink-0 border ${
                      active
                        ? 'bg-sky-400/20 text-sky-200 border-sky-400/60'
                        : 'bg-white/[0.04] text-slate-300 border-white/10 hover:text-white hover:bg-white/10'
                    }`}
                  >
                    {f.label}
                  </button>
                );
              })}
            </div>

            <div className="flex flex-wrap items-center gap-4 text-xs font-bold text-slate-400">
              <span className="inline-flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-full bg-amber-400 inline-block" />
                {isVi ? 'Dễ nhầm' : 'Tricky'}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 inline-block" />
                {isVi ? 'Hữu thanh (rung cổ)' : 'Voiced'}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-full bg-slate-400 inline-block" />
                {isVi ? 'Vô thanh (bật hơi)' : 'Unvoiced'}
              </span>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-[1.25fr_0.95fr] gap-6 items-start">
            {/* Left: Interactive 44 IPA Grid */}
            <div className="space-y-5">
              {groupedSections.map((group) => (
                <div key={group.key} className="glass-panel rounded-3xl p-4 sm:p-5 space-y-3">
                  <div className="flex items-center justify-between">
                    <h2 className="font-display text-lg font-extrabold text-white">
                      {isVi ? group.titleVi : group.titleEn}
                    </h2>
                    <span className="text-xs font-bold text-slate-400 tabular-nums">
                      {group.items.length} {isVi ? 'âm' : 'sounds'}
                    </span>
                  </div>

                  <div className="grid grid-cols-4 sm:grid-cols-6 md:grid-cols-7 lg:grid-cols-6 xl:grid-cols-8 gap-2">
                    {group.items.map((p) => {
                      const active = selectedPhoneme.id === p.id;
                      const dotColor = p.voicing === 'voiced' ? 'bg-emerald-400' : p.voicing === 'unvoiced' ? 'bg-slate-400' : '';
                      return (
                        <button
                          key={p.id}
                          type="button"
                          onClick={() => {
                            sfx.click(soundOn);
                            setSelectedPhonemeId(p.id);
                            play(p.examples[0].word);
                          }}
                          className={`relative rounded-2xl p-2.5 min-h-[70px] flex flex-col items-center justify-center gap-0.5 cursor-pointer transition-all border ${
                            active
                              ? 'bg-amber-400/20 border-amber-300 text-amber-200 shadow-lg shadow-amber-500/15 scale-[1.03]'
                              : 'bg-white/[0.04] border-white/10 text-white hover:bg-white/10 hover:border-white/25'
                          }`}
                          aria-label={`Âm ${p.symbol} — ví dụ ${p.examples[0].word}`}
                        >
                          {p.trickyForVi && (
                            <span
                              className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-amber-400"
                              title="Âm người Việt dễ phát âm sai"
                            />
                          )}
                          {dotColor && (
                            <span
                              className={`absolute top-1.5 left-1.5 w-2 h-2 rounded-full ${dotColor}`}
                              title={p.voicing === 'voiced' ? 'Hữu thanh (rung cổ)' : 'Vô thanh'}
                            />
                          )}
                          <span className="font-display text-xl sm:text-2xl font-extrabold leading-none">
                            {p.symbol}
                          </span>
                          <span className="text-[11px] font-bold text-slate-300 truncate max-w-full">
                            {p.examples[0].word}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              ))}
            </div>

            {/* Right: Focused Phoneme Inspector */}
            <aside className="glass-panel rounded-3xl p-5 sm:p-6 space-y-5 lg:sticky lg:top-24 border border-amber-300/25">
              <div className="flex items-start justify-between gap-4">
                <div className="flex items-center gap-4">
                  <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-amber-400/25 to-sky-400/15 border border-amber-300/40 flex items-center justify-center shrink-0">
                    <span className="font-display text-4xl font-extrabold text-amber-200">
                      /{selectedPhoneme.symbol}/
                    </span>
                  </div>
                  <div className="space-y-1">
                    <p className="text-xs font-extrabold uppercase tracking-wider text-sky-300">
                      {selectedPhoneme.groupLabelVi}
                    </p>
                    <h2 className="font-display text-2xl font-extrabold text-white">
                      {isVi ? 'Cách phát âm chuẩn' : 'How to pronounce'}
                    </h2>
                    <div className="flex flex-wrap items-center gap-2 text-xs font-bold text-slate-300">
                      {selectedPhoneme.voicing && (
                        <span>
                          {selectedPhoneme.voicing === 'voiced'
                            ? isVi
                              ? '● Hữu thanh (rung cổ họng)'
                              : '● Voiced'
                            : isVi
                              ? '○ Vô thanh (chỉ bật hơi)'
                              : '○ Unvoiced'}
                        </span>
                      )}
                      {pairedPhoneme && (
                        <button
                          type="button"
                          onClick={() => {
                            sfx.click(soundOn);
                            setSelectedPhonemeId(pairedPhoneme.id);
                            play(pairedPhoneme.examples[0].word);
                          }}
                          className="text-amber-300 hover:text-amber-200 underline underline-offset-4 cursor-pointer"
                        >
                          {isVi ? `Cặp đối lập: /${pairedPhoneme.symbol}/` : `Pair: /${pairedPhoneme.symbol}/`}
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              </div>

              {/* Mouth / Tongue Guidance */}
              <div className="rounded-2xl bg-white/[0.04] border border-white/10 p-4 space-y-2">
                <p className="text-xs font-extrabold uppercase tracking-wider text-emerald-300">
                  {isVi ? 'Khẩu hình môi & vị trí lưỡi' : 'Mouth & tongue position'}
                </p>
                <p className="text-sm text-slate-100 leading-relaxed">{selectedPhoneme.howToVi}</p>
                <p className="text-xs text-slate-300 pt-1">
                  <strong className="text-slate-100">{isVi ? 'Mặt chữ thường gặp:' : 'Spellings:'}</strong>{' '}
                  {selectedPhoneme.spellingHints}
                </p>
              </div>

              {/* Common mistake callout */}
              {selectedPhoneme.commonMistakeVi && (
                <div className="rounded-2xl bg-rose-500/12 border border-rose-400/30 p-3.5 flex items-start gap-2.5">
                  <AlertCircle className="w-4 h-4 text-rose-300 shrink-0 mt-0.5" />
                  <p className="text-xs sm:text-sm text-rose-100 leading-relaxed">
                    <strong>{isVi ? 'Lưu ý hay sai:' : 'Common pitfall:'}</strong>{' '}
                    {selectedPhoneme.commonMistakeVi}
                  </p>
                </div>
              )}

              {/* 3 Playable Flyers A2 Examples */}
              <div className="space-y-2.5">
                <p className="text-xs font-extrabold uppercase tracking-wider text-amber-300">
                  {isVi ? '3 từ mẫu Cambridge A2 Flyers' : '3 Cambridge Flyers examples'}
                </p>
                <div className="space-y-2">
                  {selectedPhoneme.examples.map((ex) => (
                    <div
                      key={ex.word}
                      className="rounded-2xl bg-[#0D162D] border border-white/10 px-4 py-3 flex items-center justify-between gap-3"
                    >
                      <div className="min-w-0">
                        <div className="flex flex-wrap items-baseline gap-2">
                          <span className="font-display text-lg font-extrabold text-white">
                            {ex.word}
                          </span>
                          <span className="text-xs font-bold text-sky-300">{ex.ipa}</span>
                        </div>
                        <p className="text-xs text-slate-300 truncate">{ex.meaningVi}</p>
                      </div>

                      <div className="flex items-center gap-1.5 shrink-0">
                        <button
                          type="button"
                          onClick={() => play(ex.word, 0.72)}
                          className="px-2.5 py-1.5 rounded-xl bg-white/[0.06] hover:bg-white/15 border border-white/10 text-xs font-bold text-slate-200 inline-flex items-center gap-1 cursor-pointer transition-colors"
                          title="Nghe chậm 0.72x"
                        >
                          <Snail className="w-3.5 h-3.5" />
                          <span>{isVi ? 'Chậm' : 'Slow'}</span>
                        </button>
                        <button
                          type="button"
                          onClick={() => play(ex.word)}
                          className="px-3 py-1.5 rounded-xl bg-sky-500 hover:bg-sky-400 text-slate-950 text-xs font-extrabold inline-flex items-center gap-1 cursor-pointer transition-colors"
                        >
                          <Volume2 className="w-3.5 h-3.5" />
                          <span>{isVi ? 'Nghe' : 'Play'}</span>
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </aside>
          </div>
        </section>
      )}

      {/* =====================================================================
          TAB 2: INTONATION CONTOURS, WORD STRESS & SENTENCE STRESS
         ===================================================================== */}
      {activeTab === 'intonation' && (
        <section className="space-y-8">
          {/* Part A: Intonation Pitch Contours */}
          <div className="space-y-4">
            <div>
              <h2 className="font-display text-2xl font-extrabold text-white">
                {isVi ? '1. Biểu đồ ngữ điệu Anh–Anh (Intonation Contours)' : '1. British English Intonation Contours'}
              </h2>
              <p className="text-sm text-slate-300 mt-1">
                {isVi
                  ? 'Quan sát đường cong cao độ (Pitch) và bấm nghe từng câu mẫu chuẩn Cambridge Flyers Speaking.'
                  : 'Follow the visual pitch curve and listen to authentic Cambridge Flyers Speaking examples.'}
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
              {INTONATION_PATTERNS.map((item) => (
                <article key={item.id} className="glass-panel rounded-3xl p-5 space-y-4">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                    <div className="space-y-1">
                      <p className="text-xs font-bold text-amber-300">{item.flyersUseVi}</p>
                      <h3 className="font-display text-lg font-extrabold text-white">
                        {item.titleVi}
                      </h3>
                    </div>
                    <div className="rounded-2xl bg-[#090E1E]/80 border border-white/10 px-3 py-1.5 shrink-0 flex items-center gap-2">
                      <PitchContourSvg contour={item.contour} compact />
                      <span className="font-display text-sm font-extrabold text-slate-200 whitespace-nowrap">
                        {item.symbol}
                      </span>
                    </div>
                  </div>

                  <p className="text-sm text-slate-300 leading-relaxed">{item.ruleVi}</p>

                  <div className="space-y-2">
                    {item.examples.map((ex) => (
                      <div
                        key={ex.sentence}
                        className="rounded-2xl bg-white/[0.04] border border-white/10 p-3 flex items-center justify-between gap-3"
                      >
                        <div className="space-y-0.5 min-w-0">
                          <p className="text-sm font-bold text-white leading-snug">
                            {ex.sentence}{' '}
                            <span className="text-xs font-extrabold text-sky-300">
                              ({isVi ? 'trọng tâm' : 'focus'}: {ex.focusWord})
                            </span>
                          </p>
                          <p className="text-xs text-slate-400">{ex.translationVi}</p>
                        </div>
                        <button
                          type="button"
                          onClick={() => play(ex.sentence)}
                          className="w-9 h-9 rounded-xl bg-sky-500/20 hover:bg-sky-500/35 border border-sky-400/40 text-sky-200 flex items-center justify-center shrink-0 cursor-pointer transition-colors"
                          aria-label={`Nghe câu ${ex.sentence}`}
                        >
                          <Volume2 className="w-4 h-4" />
                        </button>
                      </div>
                    ))}
                  </div>
                </article>
              ))}
            </div>
          </div>

          {/* Part B: Sentence Stress & Weak Forms */}
          <div className="space-y-4">
            <div>
              <h2 className="font-display text-2xl font-extrabold text-white">
                {isVi ? '2. Trọng âm câu & Dạng yếu (Weak Forms /ə/)' : '2. Sentence Stress & Weak Forms'}
              </h2>
              <p className="text-sm text-slate-300 mt-1">
                {isVi
                  ? 'Từ mang nghĩa chính (Danh, Động, Tính, Trạng) đọc TO và RÕ; từ nối/giới từ/mạo từ đọc lướt nhẹ với âm /ə/.'
                  : 'Content words are spoken louder and longer; small grammar words weaken to schwa /ə/.'}
              </p>
            </div>

            <div className="grid grid-cols-1 gap-4">
              {SENTENCE_STRESS_ITEMS.map((item) => (
                <div key={item.id} className="glass-panel rounded-3xl p-5 space-y-4">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <span className="text-xs font-extrabold uppercase tracking-wider text-emerald-300">
                      {item.contextVi}
                    </span>
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => play(item.fullText, 0.72)}
                        className="px-3 py-1.5 rounded-xl bg-white/[0.06] hover:bg-white/15 border border-white/10 text-xs font-bold text-slate-200 inline-flex items-center gap-1.5 cursor-pointer"
                      >
                        <Snail className="w-3.5 h-3.5" />
                        {isVi ? 'Nghe chậm' : 'Slow'}
                      </button>
                      <button
                        type="button"
                        onClick={() => play(item.fullText)}
                        className="px-3.5 py-1.5 rounded-xl bg-amber-400 hover:bg-amber-300 text-amber-950 text-xs font-extrabold inline-flex items-center gap-1.5 cursor-pointer"
                      >
                        <Play className="w-3.5 h-3.5 fill-current" />
                        {isVi ? 'Nghe nhịp câu' : 'Play rhythm'}
                      </button>
                    </div>
                  </div>

                  {/* Visual Rhythm Words */}
                  <div className="flex flex-wrap items-end gap-x-3 gap-y-4 py-2 px-4 rounded-2xl bg-[#090E1E]/75 border border-white/10">
                    {item.tokens.map((tok, i) => (
                      <div key={i} className="flex flex-col items-center gap-1">
                        {tok.stressed && (
                          <span className="w-2.5 h-2.5 rounded-full bg-amber-400" aria-hidden="true" />
                        )}
                        <span
                          className={
                            tok.stressed
                              ? 'font-display text-xl sm:text-2xl font-extrabold text-amber-200 leading-none'
                              : 'text-sm sm:text-base font-bold text-slate-400 leading-none pb-0.5'
                          }
                        >
                          {tok.text}
                        </span>
                        {tok.weakIpa ? (
                          <span className="text-[11px] font-bold text-sky-300/90 leading-none">
                            {tok.weakIpa}
                          </span>
                        ) : (
                          <span className="text-[11px] text-transparent leading-none select-none">.</span>
                        )}
                      </div>
                    ))}
                  </div>

                  <p className="text-xs sm:text-sm text-slate-300">{item.tipVi}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Part C: Word Stress Rules */}
          <div className="space-y-4">
            <div>
              <h2 className="font-display text-2xl font-extrabold text-white">
                {isVi ? '3. Sáu quy tắc trọng âm từ dễ nhớ nhất' : '3. Six Core Word Stress Rules'}
              </h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {STRESS_RULES.map((rule) => (
                <article key={rule.id} className="glass-panel rounded-3xl p-5 space-y-3 flex flex-col">
                  <div className="space-y-1">
                    <p className="text-xs font-extrabold text-amber-300">{rule.patternLabel}</p>
                    <h3 className="font-display text-lg font-extrabold text-white">{rule.titleVi}</h3>
                    <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">{rule.ruleVi}</p>
                  </div>

                  <div className="space-y-2 mt-auto pt-2">
                    {rule.examples.map((ex) => (
                      <button
                        key={ex.word}
                        type="button"
                        onClick={() => play(ex.word)}
                        className="w-full rounded-2xl bg-white/[0.04] hover:bg-white/[0.09] border border-white/10 p-3 text-left flex items-center justify-between gap-2 cursor-pointer transition-colors"
                      >
                        <div className="space-y-1 min-w-0">
                          <div className="flex flex-wrap items-center gap-1">
                            {ex.syllables.map((sy, idx) => (
                              <span
                                key={idx}
                                className={`px-2 py-0.5 rounded-lg text-xs font-extrabold ${
                                  idx === ex.stressedIndex
                                    ? 'bg-amber-400 text-amber-950'
                                    : 'bg-white/10 text-slate-300'
                                }`}
                              >
                                {sy}
                              </span>
                            ))}
                          </div>
                          <p className="text-[11px] text-slate-400 truncate">
                            <span className="text-sky-300 font-bold">{ex.ipa}</span> · {ex.meaningVi}
                          </p>
                        </div>
                        <Volume2 className="w-4 h-4 text-sky-300 shrink-0" />
                      </button>
                    ))}
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* =====================================================================
          TAB 3: -ED / -S ENDINGS, CONNECTED SPEECH & SILENT LETTERS
         ===================================================================== */}
      {activeTab === 'endings' && (
        <section className="space-y-8">
          {/* Part A: -ed / -s rules + Mini Quiz */}
          <div className="space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <h2 className="font-display text-2xl font-extrabold text-white">
                  {isVi ? '1. Quy tắc phát âm đuôi -ed và -s / -es' : '1. -ed & -s/-es Ending Rules'}
                </h2>
                <p className="text-sm text-slate-300 mt-1">
                  {isVi
                    ? 'Hai đuôi từ dễ mất điểm nhất trong Cambridge Flyers Speaking & Listening.'
                    : 'Master the exact voicing rule behind English past tense and plural endings.'}
                </p>
              </div>
              <div className="inline-flex rounded-xl bg-white/[0.04] border border-white/10 p-1">
                <button
                  type="button"
                  onClick={() => handleSwitchEndingMode('ed')}
                  className={`px-4 py-1.5 rounded-lg text-xs font-extrabold cursor-pointer transition-colors ${
                    endingMode === 'ed' ? 'bg-amber-400 text-amber-950' : 'text-slate-300 hover:text-white'
                  }`}
                >
                  {isVi ? 'Đuôi -ed' : '-ed Endings'}
                </button>
                <button
                  type="button"
                  onClick={() => handleSwitchEndingMode('s')}
                  className={`px-4 py-1.5 rounded-lg text-xs font-extrabold cursor-pointer transition-colors ${
                    endingMode === 's' ? 'bg-amber-400 text-amber-950' : 'text-slate-300 hover:text-white'
                  }`}
                >
                  {isVi ? 'Đuôi -s / -es' : '-s / -es Endings'}
                </button>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {(endingMode === 'ed' ? ED_ENDING_GROUPS : S_ENDING_GROUPS).map((group) => (
                <article key={group.id} className="glass-panel rounded-3xl p-5 space-y-3">
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="font-display text-xl font-extrabold text-white">{group.titleVi}</h3>
                    <span className="font-display text-xl font-extrabold text-amber-300">{group.sound}</span>
                  </div>
                  <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">{group.ruleVi}</p>
                  <div className="grid grid-cols-2 gap-2 pt-1">
                    {group.examples.map((ex) => (
                      <button
                        key={ex.word}
                        type="button"
                        onClick={() => play(ex.word)}
                        className="rounded-xl bg-white/[0.04] hover:bg-white/10 border border-white/10 p-2.5 text-left cursor-pointer transition-colors"
                      >
                        <div className="flex items-center justify-between gap-1">
                          <span className="text-sm font-extrabold text-white truncate">{ex.word}</span>
                          <Volume2 className="w-3.5 h-3.5 text-sky-300 shrink-0" />
                        </div>
                        <p className="text-[11px] font-bold text-sky-300">{ex.ipa}</p>
                        <p className="text-[11px] text-slate-400 truncate">{ex.meaningVi}</p>
                      </button>
                    ))}
                  </div>
                </article>
              ))}
            </div>

            {/* Interactive Ending Mini-Quiz */}
            <div className="glass-panel rounded-3xl p-5 sm:p-6 border border-sky-400/25 space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="space-y-0.5">
                  <p className="text-xs font-extrabold uppercase tracking-wider text-sky-300">
                    {isVi ? 'Thử tài phản xạ nhanh' : 'Quick Sorting Challenge'}
                  </p>
                  <h3 className="font-display text-xl font-extrabold text-white">
                    {isVi
                      ? `Từ “${currentEndingQ.word}” có đuôi ${endingMode === 'ed' ? '-ed' : '-s/-es'} phát âm là gì?`
                      : `How is the ending of “${currentEndingQ.word}” pronounced?`}
                  </h3>
                </div>
                <div className="text-xs font-bold text-slate-300 tabular-nums">
                  {isVi ? 'Đúng:' : 'Score:'}{' '}
                  <strong className="text-emerald-300">
                    {endingStats.correct}/{endingStats.total}
                  </strong>{' '}
                  · {isVi ? 'Chuỗi:' : 'Streak:'}{' '}
                  <strong className="text-amber-300">{endingStats.streak}</strong>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() => play(currentEndingQ.word)}
                  className="px-4 py-2 rounded-xl bg-sky-500 hover:bg-sky-400 text-slate-950 text-sm font-extrabold inline-flex items-center gap-1.5 cursor-pointer"
                >
                  <Volume2 className="w-4 h-4" />
                  {isVi ? 'Nghe từ' : 'Listen'}
                </button>
                <span className="text-sm text-slate-300">({currentEndingQ.meaningVi})</span>
                <div className="flex flex-wrap items-center gap-2 ml-auto">
                  {endingOptions.map((opt) => {
                    const isPicked = endingChoice === opt;
                    const isCorrect = opt === currentEndingQ.answer;
                    let cls =
                      'bg-white/[0.06] border-white/15 text-white hover:bg-white/15';
                    if (endingChoice !== null) {
                      if (isCorrect) cls = 'bg-emerald-500/25 border-emerald-400 text-emerald-200';
                      else if (isPicked) cls = 'bg-rose-500/25 border-rose-400 text-rose-200';
                      else cls = 'bg-white/[0.03] border-white/10 text-slate-500';
                    }
                    return (
                      <button
                        key={opt}
                        type="button"
                        onClick={() => handlePickEnding(opt)}
                        className={`px-5 py-2.5 rounded-xl border font-display text-base font-extrabold cursor-pointer transition-colors ${cls}`}
                      >
                        {opt}
                      </button>
                    );
                  })}
                </div>
              </div>

              {endingChoice !== null && (
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-2 border-t border-white/10">
                  <div className="flex items-start gap-2 text-sm">
                    {endingChoice === currentEndingQ.answer ? (
                      <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                    ) : (
                      <XCircle className="w-4 h-4 text-rose-400 shrink-0 mt-0.5" />
                    )}
                    <p className="text-slate-200">
                      <strong>
                        {currentEndingQ.word} {currentEndingQ.ipa}
                      </strong>{' '}
                      — {currentEndingQ.ruleVi}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={handleNextEnding}
                    className="btn-3d btn-3d-gold px-4 py-2 rounded-xl text-xs font-extrabold cursor-pointer whitespace-nowrap shrink-0"
                  >
                    {isVi ? 'Từ tiếp theo →' : 'Next word →'}
                  </button>
                </div>
              )}
            </div>
          </div>

          {/* Part B: Connected Speech */}
          <div className="space-y-4">
            <div>
              <h2 className="font-display text-2xl font-extrabold text-white">
                {isVi ? '2. Nối âm & Nuốt âm tự nhiên (Connected Speech)' : '2. Connected Speech (Linking & Elision)'}
              </h2>
              <p className="text-sm text-slate-300 mt-1">
                {isVi
                  ? 'Bí quyết nghe bắt kịp bài Cambridge Flyers Listening và nói liền mạch như người bản xứ.'
                  : 'Hear how consonants smoothly link into the next vowel in natural British English.'}
              </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {CONNECTED_SPEECH_ITEMS.map((item) => (
                <article key={item.id} className="glass-panel rounded-3xl p-5 space-y-3">
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <h3 className="font-display text-xl font-extrabold text-white">{item.written}</h3>
                      <p className="text-sm font-bold text-amber-300">→ “{item.spokenHint}”</p>
                    </div>
                    <button
                      type="button"
                      onClick={() => play(item.written)}
                      className="w-9 h-9 rounded-xl bg-sky-500/20 hover:bg-sky-500/35 border border-sky-400/40 text-sky-200 flex items-center justify-center shrink-0 cursor-pointer"
                      aria-label={`Nghe cụm ${item.written}`}
                    >
                      <Volume2 className="w-4 h-4" />
                    </button>
                  </div>
                  <p className="text-xs font-bold text-sky-300">
                    {item.ipa} <span className="text-slate-400 font-normal">· {item.meaningVi}</span>
                  </p>
                  <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">{item.tipVi}</p>
                </article>
              ))}
            </div>
          </div>

          {/* Part C: Silent Letters */}
          <div className="space-y-4">
            <div>
              <h2 className="font-display text-2xl font-extrabold text-white">
                {isVi ? '3. Mười từ có chữ cái câm (Silent Letters) hay ra thi' : '3. Ten Essential Silent-Letter Words'}
              </h2>
              <p className="text-sm text-slate-300 mt-1">
                {isVi
                  ? 'Chữ gạch ngang màu hồng được viết nhưng KHÔNG đọc thành tiếng.'
                  : 'Crossed-out letters are written in spelling but completely silent in speech.'}
              </p>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-3">
              {SILENT_LETTER_ITEMS.map((item) => (
                <button
                  key={item.word}
                  type="button"
                  onClick={() => play(item.word)}
                  className="glass-panel rounded-2xl p-4 text-left hover:border-amber-300/40 transition-all cursor-pointer space-y-1.5 group"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-display text-xl font-extrabold text-white tracking-wide">
                      {highlightSilentWord(item.word, item.silent)}
                    </span>
                    <Volume2 className="w-4 h-4 text-slate-400 group-hover:text-sky-300 shrink-0" />
                  </div>
                  <p className="text-xs font-bold text-sky-300">{item.ipa}</p>
                  <p className="text-[11px] text-slate-400">
                    {item.meaningVi} ·{' '}
                    <span className="text-rose-300 font-bold">
                      {isVi ? `câm "${item.silent}"` : `silent "${item.silent}"`}
                    </span>
                  </p>
                </button>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* =====================================================================
          TAB 4: MINIMAL PAIRS EAR QUIZ & REAL MICROPHONE SHADOWING STUDIO
         ===================================================================== */}
      {activeTab === 'drills' && (
        <section className="space-y-8">
          {/* Part A: Ear Training Minimal Pairs Quiz */}
          <div className="glass-panel rounded-3xl p-5 sm:p-6 border border-amber-300/25 space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="space-y-1">
                <div className="flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-amber-300">
                  <Ear className="w-4 h-4" />
                  <span>{isVi ? 'Thử tai nghe — Đoán đúng từ Anh–Anh' : 'Minimal Pair Ear Quiz'}</span>
                </div>
                <h2 className="font-display text-2xl font-extrabold text-white">
                  {isVi
                    ? `Cặp âm ${currentPair.soundA} và ${currentPair.soundB}`
                    : `Contrast ${currentPair.soundA} vs ${currentPair.soundB}`}
                </h2>
              </div>

              <div className="text-xs sm:text-sm font-bold text-slate-300 tabular-nums">
                {isVi ? 'Điểm:' : 'Score:'}{' '}
                <strong className="text-emerald-300">
                  {mpStats.correct}/{mpStats.total}
                </strong>{' '}
                · {isVi ? 'Chuỗi:' : 'Streak:'}{' '}
                <strong className="text-amber-300">{mpStats.streak}</strong>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2.5">
              <button
                type="button"
                onClick={() => handlePlayMpQuiz()}
                className="btn-3d btn-3d-gold px-5 py-2.5 rounded-2xl text-sm font-extrabold inline-flex items-center gap-2 cursor-pointer"
              >
                <Volume2 className="w-4 h-4" />
                {isVi ? 'Phát từ bí ẩn' : 'Play mystery word'}
              </button>
              <button
                type="button"
                onClick={() => handlePlayMpQuiz(0.7)}
                className="px-4 py-2.5 rounded-2xl bg-white/[0.06] hover:bg-white/15 border border-white/15 text-xs font-extrabold text-slate-200 inline-flex items-center gap-1.5 cursor-pointer"
              >
                <Snail className="w-4 h-4" />
                {isVi ? 'Nghe chậm 0.7×' : 'Play slow'}
              </button>
              <button
                type="button"
                onClick={() => handleNextMp(true)}
                className="px-4 py-2.5 rounded-2xl bg-white/[0.06] hover:bg-white/15 border border-white/15 text-xs font-extrabold text-slate-200 inline-flex items-center gap-1.5 cursor-pointer ml-auto"
              >
                <Shuffle className="w-4 h-4" />
                {isVi ? 'Đổi cặp khác' : 'Random pair'}
              </button>
            </div>

            {/* Two Big Choice Buttons */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {(['A', 'B'] as const).map((side) => {
                const word = side === 'A' ? currentPair.wordA : currentPair.wordB;
                const ipa = side === 'A' ? currentPair.ipaA : currentPair.ipaB;
                const meaning = side === 'A' ? currentPair.meaningA : currentPair.meaningB;
                const picked = mpPickedSide === side;
                const isAnswer = mpTargetSide === side;

                let cardCls =
                  'bg-[#0D162D] border-white/15 hover:border-sky-400/60 hover:bg-[#132040]';
                if (mpPickedSide !== null) {
                  if (isAnswer) cardCls = 'bg-emerald-500/20 border-emerald-400';
                  else if (picked) cardCls = 'bg-rose-500/20 border-rose-400';
                  else cardCls = 'bg-[#0D162D]/60 border-white/10 opacity-70';
                }

                return (
                  <button
                    key={side}
                    type="button"
                    onClick={() => handlePickMp(side)}
                    className={`rounded-3xl border-2 p-5 text-left transition-all cursor-pointer flex items-center justify-between gap-4 ${cardCls}`}
                  >
                    <div>
                      <p className="font-display text-3xl font-extrabold text-white">{word}</p>
                      <p className="text-sm font-bold text-sky-300 mt-0.5">{ipa}</p>
                      <p className="text-xs text-slate-300 mt-1">{meaning}</p>
                    </div>
                    <span className="text-xs font-extrabold uppercase tracking-wider text-slate-400">
                      {mpPickedSide !== null && isAnswer
                        ? '✓ Đúng'
                        : mpPickedSide !== null && picked
                          ? '✗ Chưa đúng'
                          : side}
                    </span>
                  </button>
                );
              })}
            </div>

            {mpPickedSide !== null && (
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 rounded-2xl bg-white/[0.04] border border-white/10 p-4">
                <p className="text-sm text-slate-200 leading-relaxed">
                  <strong>{isVi ? 'Mẹo phân biệt:' : 'Tip:'}</strong> {currentPair.tipVi}
                </p>
                <button
                  type="button"
                  onClick={() => handleNextMp(false)}
                  className="btn-3d btn-3d-mint px-4 py-2 rounded-xl text-xs font-extrabold cursor-pointer whitespace-nowrap shrink-0"
                >
                  {isVi ? 'Câu tiếp theo →' : 'Next pair →'}
                </button>
              </div>
            )}

            {/* Quick Directory of all 10 minimal pairs */}
            <div className="pt-3 border-t border-white/10 space-y-2.5">
              <p className="text-xs font-extrabold uppercase tracking-wider text-slate-400">
                {isVi ? 'Tất cả 10 cặp âm dễ nhầm (bấm để nghe đối chiếu)' : 'All 10 minimal pairs'}
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-2">
                {MINIMAL_PAIRS.map((mp, idx) => (
                  <div
                    key={mp.id}
                    className={`rounded-xl border p-2.5 flex flex-col gap-1.5 ${
                      idx === mpPairIdx
                        ? 'bg-amber-400/12 border-amber-300/40'
                        : 'bg-white/[0.03] border-white/10'
                    }`}
                  >
                    <div className="flex items-center justify-between text-[11px] font-bold text-slate-400">
                      <span>
                        {mp.soundA} ↔ {mp.soundB}
                      </span>
                      <button
                        type="button"
                        onClick={() => {
                          setMpPairIdx(idx);
                          setMpPickedSide(null);
                          setMpTargetSide(Math.random() < 0.5 ? 'A' : 'B');
                        }}
                        className="text-amber-300 hover:underline cursor-pointer"
                      >
                        {isVi ? 'Thi' : 'Quiz'}
                      </button>
                    </div>
                    <div className="flex items-center justify-between gap-1 text-xs font-extrabold">
                      <button
                        type="button"
                        onClick={() => play(mp.wordA)}
                        className="px-2 py-1 rounded-lg bg-white/[0.06] hover:bg-sky-500/25 text-white cursor-pointer flex-1 truncate"
                      >
                        {mp.wordA}
                      </button>
                      <button
                        type="button"
                        onClick={() => play(mp.wordB)}
                        className="px-2 py-1 rounded-lg bg-white/[0.06] hover:bg-sky-500/25 text-white cursor-pointer flex-1 truncate"
                      >
                        {mp.wordB}
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Part B: Real Microphone Shadowing Studio */}
          <div className="glass-panel rounded-3xl p-5 sm:p-6 space-y-5">
            <div className="space-y-1">
              <div className="flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-sky-300">
                <Mic className="w-4 h-4" />
                <span>{isVi ? 'Phòng thu nhại theo (Shadowing Studio)' : 'Shadowing Studio'}</span>
              </div>
              <h2 className="font-display text-2xl font-extrabold text-white">
                {isVi ? 'Nghe mẫu chuẩn → Thu âm → Tự đối chiếu' : 'Listen → Record → Compare'}
              </h2>
            </div>

            {/* Drill selector buttons */}
            <div className="flex flex-wrap items-center gap-2">
              {SHADOWING_DRILLS.map((d, idx) => (
                <button
                  key={d.id}
                  type="button"
                  onClick={() => handleSelectDrill(idx)}
                  className={`px-3 py-1.5 rounded-xl text-xs font-extrabold cursor-pointer transition-colors border whitespace-nowrap ${
                    idx === drillIdx
                      ? 'bg-sky-400/20 text-sky-200 border-sky-400/60'
                      : 'bg-white/[0.04] text-slate-300 border-white/10 hover:text-white'
                  }`}
                >
                  {idx + 1}. {d.partTag}
                </button>
              ))}
            </div>

            {/* Active Shadowing Card */}
            <div className="rounded-3xl bg-[#090E1E]/85 border border-white/10 p-5 space-y-4">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div>
                  <p className="text-xs font-extrabold text-amber-300">
                    {activeDrill.partTag} · {activeDrill.labelVi}
                  </p>
                  <p className="font-display text-2xl sm:text-3xl font-extrabold text-white mt-1 leading-snug">
                    {activeDrill.markedSentence}
                  </p>
                  <p className="text-xs sm:text-sm font-bold text-sky-300 mt-1.5">
                    {activeDrill.ipaNote}
                  </p>
                </div>
                <PitchContourSvg contour={activeDrill.contour} compact />
              </div>

              <p className="text-xs sm:text-sm text-slate-300 leading-relaxed border-t border-white/10 pt-3">
                <strong>{isVi ? 'Mẹo ngữ điệu:' : 'Intonation tip:'}</strong> {activeDrill.tipVi}
              </p>

              {/* Controls */}
              <div className="flex flex-wrap items-center gap-3 pt-1">
                <button
                  type="button"
                  onClick={() => play(activeDrill.sentence)}
                  className="btn-3d btn-3d-cyan px-4 py-2.5 rounded-2xl text-sm font-extrabold inline-flex items-center gap-2 cursor-pointer"
                >
                  <Play className="w-4 h-4 fill-current" />
                  {isVi ? 'Nghe mẫu chuẩn' : 'Play model'}
                </button>
                <button
                  type="button"
                  onClick={() => play(activeDrill.sentence, 0.72)}
                  className="px-4 py-2.5 rounded-2xl bg-white/[0.06] hover:bg-white/15 border border-white/15 text-xs font-extrabold text-slate-200 inline-flex items-center gap-1.5 cursor-pointer"
                >
                  <Snail className="w-4 h-4" />
                  {isVi ? 'Nghe chậm' : 'Slow model'}
                </button>

                {!isRecording ? (
                  <button
                    type="button"
                    onClick={() => void handleStartRecording()}
                    className="btn-3d btn-3d-coral px-5 py-2.5 rounded-2xl text-sm font-extrabold inline-flex items-center gap-2 cursor-pointer"
                  >
                    <Mic className="w-4 h-4" />
                    {isVi ? 'Thu âm giọng con' : 'Record voice'}
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={handleStopRecording}
                    className="px-5 py-2.5 rounded-2xl bg-rose-600 hover:bg-rose-500 text-white text-sm font-extrabold inline-flex items-center gap-2 cursor-pointer tabular-nums"
                  >
                    <Square className="w-4 h-4 fill-current" />
                    {isVi ? `Dừng thu (${recordSeconds}s)` : `Stop (${recordSeconds}s)`}
                  </button>
                )}

                {recordedUrl && (
                  <button
                    type="button"
                    onClick={resetDrillRecording}
                    className="px-3.5 py-2.5 rounded-2xl bg-white/[0.05] hover:bg-white/10 text-xs font-bold text-slate-300 inline-flex items-center gap-1.5 cursor-pointer ml-auto"
                  >
                    <RotateCcw className="w-3.5 h-3.5" />
                    {isVi ? 'Thu lại' : 'Clear'}
                  </button>
                )}
              </div>

              {micError && (
                <div className="rounded-2xl bg-rose-500/15 border border-rose-400/35 px-4 py-3 text-xs sm:text-sm text-rose-200 flex items-start gap-2">
                  <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                  <span>{micError}</span>
                </div>
              )}

              {recordedUrl && (
                <div className="rounded-2xl bg-emerald-500/10 border border-emerald-400/30 p-4 space-y-3">
                  <p className="text-xs font-extrabold uppercase tracking-wider text-emerald-300">
                    {isVi ? 'Bản thu âm của con (lưu cục bộ trên máy)' : 'Your local recording'}
                  </p>
                  <audio controls src={recordedUrl} className="w-full h-10" />
                </div>
              )}

              {matchReport && (
                <div className="rounded-2xl bg-white/[0.04] border border-white/10 p-4 space-y-2.5">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="text-xs font-extrabold uppercase tracking-wider text-sky-300">
                      {isVi ? 'Kiểm tra từ khớp (en-GB)' : 'Detected words (en-GB)'}
                    </span>
                    <span className="text-xs font-extrabold text-amber-300 tabular-nums">
                      {matchReport.matched}/{matchReport.total} ({matchReport.pct}%)
                    </span>
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {matchReport.details.map((d, i) => (
                      <span
                        key={i}
                        className={`px-2 py-0.5 rounded-lg text-xs font-bold ${
                          d.hit
                            ? 'bg-emerald-500/20 text-emerald-200'
                            : 'bg-rose-500/15 text-rose-200 line-through'
                        }`}
                      >
                        {d.word}
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        </section>
      )}

      {/* =====================================================================
          TAB 5: INTERACTIVE PRONUNCIATION EXERCISES (48 ITEMS)
         ===================================================================== */}
      {activeTab === 'exercises' && (
        <PronunciationExercises isVi={isVi} soundOn={soundOn} play={play} />
      )}

      {/* =====================================================================
          TAB 6: VERIFIED AUTHORITATIVE PRONUNCIATION REFERENCES
         ===================================================================== */}
      {activeTab === 'refs' && (
        <section className="space-y-5">
          <div>
            <h2 className="font-display text-2xl font-extrabold text-white">
              {isVi
                ? 'Kho tài liệu phát âm chuẩn từ BBC, British Council & Cambridge'
                : 'Verified Authoritative Pronunciation Sources'}
            </h2>
            <p className="text-sm text-slate-300 mt-1">
              {isVi
                ? 'Toàn bộ đường dẫn chính thống bên dưới giúp phụ huynh và bé đối chiếu khẩu hình video, bảng phiên âm IPA và bài thi Speaking thật.'
                : 'Curated official resources to watch real mouth articulations, inspect IPA charts, and hear Cambridge examiners.'}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {TRUSTED_REFERENCES.map((ref) => (
              <article
                key={ref.id}
                className="glass-panel rounded-3xl p-5 flex flex-col justify-between gap-4 hover:border-amber-300/35 transition-colors"
              >
                <div className="space-y-2.5">
                  <p className="text-xs font-extrabold uppercase tracking-wider text-amber-300">
                    {ref.org}
                  </p>
                  <h3 className="font-display text-lg font-extrabold text-white leading-snug">
                    {ref.titleVi}
                  </h3>
                  <p className="text-sm text-slate-300 leading-relaxed">{ref.focusVi}</p>
                  <p className="text-xs text-slate-400 leading-relaxed pt-2 border-t border-white/10">
                    <strong className="text-emerald-300">{isVi ? 'Cách dùng:' : 'How to use:'}</strong>{' '}
                    {ref.howToUseVi}
                  </p>
                </div>

                <a
                  href={ref.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-sky-500/18 hover:bg-sky-500/30 border border-sky-400/40 text-sky-200 text-xs font-extrabold transition-colors"
                >
                  <span>{isVi ? 'Mở tài liệu chính thức' : 'Open official resource'}</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </article>
            ))}
          </div>
        </section>
      )}
    </main>
  );
};
