import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Clock,
  Lightbulb,
  Loader2,
  Maximize2,
  Mic,
  Minimize2,
  Palette,
  Send,
  Sparkles,
  Square,
  Volume2,
  X,
} from 'lucide-react';
import type { AiFeedback, AppState, Exam, ExamMode, ExamPart, Question } from '../types';
import { EXAM_THEMES } from '../data/themes';
import { formatTime, isQuestionCorrect } from '../utils/scoring';
import { sfx, speakWord, stopSpeech } from '../utils/audio';
import {
  getSpeechRecognitionCtor,
  localEvaluateSpeaking,
  localEvaluateWriting,
} from '../utils/aiCoach';
import { AudioPlayer } from '../components/AudioPlayer';
import { Mascot } from '../components/Mascot';
import { SceneIllustration } from '../components/SceneIllustration';
import { AiFeedbackCard } from '../components/AiFeedbackCard';

interface ExamPageProps {
  exam: Exam;
  mode: ExamMode;
  partIds: string[];
  state: AppState;
  onExit: () => void;
  onSubmit: (answers: Record<string, string>, durationSeconds: number) => void;
  onChangeTheme: (themeId: string) => void;
}

const COLOUR_OPTIONS = [
  { id: 'red', label: 'Red', hex: '#EF4444' },
  { id: 'blue', label: 'Blue', hex: '#3B82F6' },
  { id: 'green', label: 'Green', hex: '#22C55E' },
  { id: 'yellow', label: 'Yellow', hex: '#FACC15' },
  { id: 'orange', label: 'Orange', hex: '#F97316' },
  { id: 'purple', label: 'Purple', hex: '#A855F7' },
  { id: 'pink', label: 'Pink', hex: '#EC4899' },
  { id: 'brown', label: 'Brown', hex: '#92400E' },
];

export const ExamPage: React.FC<ExamPageProps> = ({
  exam,
  mode,
  partIds,
  state,
  onExit,
  onSubmit,
  onChangeTheme,
}) => {
  const isVi = state.profile.language === 'vi';
  const activeParts = useMemo(
    () => exam.parts.filter((p) => partIds.includes(p.id)),
    [exam.parts, partIds]
  );

  const [partIdx, setPartIdx] = useState(0);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [lightsOff, setLightsOff] = useState(false);
  const [showThemePicker, setShowThemePicker] = useState(false);
  const [showConfirmSubmit, setShowConfirmSubmit] = useState(false);
  const [showExitConfirm, setShowExitConfirm] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [selectedColourObj, setSelectedColourObj] = useState<string>('');
  const [activeBrushColour, setActiveBrushColour] = useState<string>('red');
  const [showInstantCheck, setShowInstantCheck] = useState<boolean>(false);
  const [selectedWordForBlank, setSelectedWordForBlank] = useState<string | null>(null);

  // Real Microphone Recording + AI Coach state
  const [recordingQid, setRecordingQid] = useState<string | null>(null);
  const [recordedUrls, setRecordedUrls] = useState<Record<string, string>>({});
  const [recordedBlobs, setRecordedBlobs] = useState<Record<string, Blob>>({});
  const [transcripts, setTranscripts] = useState<Record<string, string>>({});
  const [aiFeedbacks, setAiFeedbacks] = useState<Record<string, AiFeedback>>({});
  const [aiLoadingQid, setAiLoadingQid] = useState<string | null>(null);
  const [micError, setMicError] = useState<string>('');
  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const recognitionRef = useRef<{ stop: () => void } | null>(null);
  const chunksRef = useRef<Blob[]>([]);

  // Timer
  const totalTimeSec = Math.max(
    180,
    Math.round((exam.recommendedMinutes * 60 * activeParts.length) / Math.max(1, exam.parts.length))
  );
  const [elapsedSec, setElapsedSec] = useState(0);

  useEffect(() => {
    const id = window.setInterval(() => {
      setElapsedSec((prev) => prev + 1);
    }, 1000);
    return () => {
      clearInterval(id);
      stopSpeech();
    };
  }, []);

  // Auto-stop recording cleanly on unmount
  useEffect(() => {
    return () => {
      if (mediaRecorderRef.current && mediaRecorderRef.current.state !== 'inactive') {
        mediaRecorderRef.current.stop();
      }
    };
  }, []);

  const currentPart: ExamPart = activeParts[partIdx] || activeParts[0];
  const remainingSec = Math.max(0, totalTimeSec - elapsedSec);
  const theme = EXAM_THEMES.find((t) => t.id === state.profile.activeThemeId) || EXAM_THEMES[0];

  // Auto-select the first colourable object when entering a Listening Part 5 part & reset instant check
  useEffect(() => {
    setShowInstantCheck(false);
    setSelectedWordForBlank(null);
    if (currentPart.format === 'listen-colour') {
      const firstColourQ = currentPart.questions.find((q) => q.kind === 'colour-item');
      if (firstColourQ && firstColourQ.kind === 'colour-item') {
        setSelectedColourObj(firstColourQ.targetObjectId);
      }
    }
  }, [currentPart.id, currentPart.format, currentPart.questions]);

  // Question completion counts
  const allQuestionIds = useMemo(() => {
    const ids: string[] = [];
    for (const p of activeParts) {
      for (const q of p.questions) ids.push(q.id);
      if (p.extraTitleQuestion) ids.push(p.extraTitleQuestion.id);
    }
    return ids;
  }, [activeParts]);

  const answeredCount = allQuestionIds.filter((id) => Boolean(answers[id]?.trim())).length;
  const progressPct = allQuestionIds.length ? Math.round((answeredCount / allQuestionIds.length) * 100) : 0;

  const setAnswer = (qid: string, val: string) => {
    setAnswers((prev) => ({ ...prev, [qid]: val }));
  };

  const toggleFullscreen = () => {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen?.().then(() => setIsFullscreen(true)).catch(() => {});
    } else {
      document.exitFullscreen?.().then(() => setIsFullscreen(false)).catch(() => {});
    }
  };

  // Real microphone record/stop + optional live speech-to-text transcript
  const handleRecordToggle = async (qid: string) => {
    setMicError('');
    if (recordingQid === qid) {
      mediaRecorderRef.current?.stop();
      recognitionRef.current?.stop();
      setRecordingQid(null);
      return;
    }
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      const mr = new MediaRecorder(stream);
      chunksRef.current = [];
      mr.ondataavailable = (ev) => {
        if (ev.data.size > 0) chunksRef.current.push(ev.data);
      };
      mr.onstop = () => {
        const blob = new Blob(chunksRef.current, { type: 'audio/webm' });
        const url = URL.createObjectURL(blob);
        setRecordedUrls((prev) => ({ ...prev, [qid]: url }));
        setRecordedBlobs((prev) => ({ ...prev, [qid]: blob }));
        setAnswer(qid, `recorded:${Date.now()}`);
        stream.getTracks().forEach((t) => t.stop());
      };
      mediaRecorderRef.current = mr;
      mr.start();

      const RecCtor = getSpeechRecognitionCtor();
      if (RecCtor) {
        try {
          const rec = new RecCtor();
          rec.lang = 'en-GB';
          rec.continuous = true;
          rec.interimResults = true;
          rec.onresult = (ev) => {
            let text = '';
            for (let i = 0; i < ev.results.length; i++) {
              text += ev.results[i][0].transcript + ' ';
            }
            setTranscripts((prev) => ({ ...prev, [qid]: text.trim() }));
          };
          rec.onerror = () => {};
          rec.start();
          recognitionRef.current = rec;
        } catch {
          // Ignore recognition init error
        }
      }

      setRecordingQid(qid);
    } catch {
      setMicError(
        isVi
          ? 'Không mở được micro. Bé vẫn có thể đọc to rồi bấm “Đã luyện nói xong” nhé!'
          : 'Microphone unavailable. You can still speak aloud and click "Mark as Practised".'
      );
    }
  };

  const handleGradeWritingAi = (q: Question, text: string) => {
    if (q.kind !== 'writing-story') return;
    setAiLoadingQid(q.id);
    const fb = localEvaluateWriting(text, q.minWords, q.suggestedKeywords, q.sampleAnswer);
    setAiFeedbacks((prev) => ({ ...prev, [q.id]: fb }));
    setAiLoadingQid(null);
    sfx.coin(state.profile.soundEnabled);
  };

  const handleGradeSpeakingAi = (q: Question) => {
    if (q.kind !== 'speaking-task') return;
    setAiLoadingQid(q.id);
    const fb = localEvaluateSpeaking(
      transcripts[q.id] || '',
      q.keyPhrases,
      q.sampleAnswer,
      Boolean(recordedBlobs[q.id])
    );
    setAiFeedbacks((prev) => ({ ...prev, [q.id]: fb }));
    setAiLoadingQid(null);
    sfx.coin(state.profile.soundEnabled);
  };

  // Colour map for Listening Part 5 interactive SVG
  const colourMap: Record<string, string> = {};
  if (currentPart.format === 'listen-colour') {
    for (const q of currentPart.questions) {
      if (q.kind === 'colour-item' && answers[q.id]) {
        colourMap[q.targetObjectId] = answers[q.id];
      }
    }
  }

  // Render inline paragraphs with interactive blanks (Parts 3, 4, 6)
  const renderInteractiveStory = (part: ExamPart) => {
    if (!part.storyParagraphs) return null;
    const qMap = new Map<string, Question>(part.questions.map((q) => [q.id, q]));

    return (
      <div className="space-y-3 text-[15px] leading-8 text-slate-800 font-semibold">
        {part.storyTitle && (
          <h3 className="font-display text-xl font-extrabold text-indigo-900 text-center pb-1 border-b-2 border-amber-200">
            {part.storyTitle}
          </h3>
        )}
        {part.storyParagraphs.map((para, pIdx) => {
          const segments = para.split(/(\{\{[^}]+\}\})/g);
          return (
            <p key={pIdx}>
              {segments.map((seg, sIdx) => {
                const match = seg.match(/^\{\{([^}]+)\}\}$/);
                if (!match) return <span key={sIdx}>{seg}</span>;
                const qid = match[1];
                const q = qMap.get(qid);
                if (!q) return null;
                const val = answers[qid] || '';

                if (part.format === 'cloze-mcq' && q.kind === 'mcq') {
                  return (
                    <span key={sIdx} className="inline-flex items-center mx-1 align-middle">
                      <select
                        value={val}
                        onChange={(e) => setAnswer(qid, e.target.value)}
                        className={`px-2.5 py-0.5 rounded-xl border-2 text-sm font-extrabold cursor-pointer ${
                          val
                            ? 'bg-sky-100 border-sky-500 text-sky-900'
                            : 'bg-amber-50 border-amber-300 text-slate-500'
                        }`}
                      >
                        <option value="">({q.number}) ...</option>
                        {q.options.map((opt) => (
                          <option key={opt.id} value={opt.id}>
                            {opt.label}
                          </option>
                        ))}
                      </select>
                    </span>
                  );
                }

                if (part.format === 'story-gap-fill') {
                  return (
                    <button
                      key={sIdx}
                      type="button"
                      onClick={() => {
                        if (selectedWordForBlank) {
                          sfx.pop(state.profile.soundEnabled);
                          setAnswer(qid, selectedWordForBlank);
                          setSelectedWordForBlank(null);
                        } else if (val) {
                          setAnswer(qid, '');
                        }
                      }}
                      className={`inline-flex items-center gap-1 mx-1 px-3 py-0.5 rounded-xl border-2 border-dashed text-sm font-extrabold align-middle transition-colors cursor-pointer ${
                        val
                          ? 'bg-violet-100 border-violet-500 border-solid text-violet-900'
                          : selectedWordForBlank
                          ? 'bg-amber-100 border-amber-500 text-amber-900 animate-pulse'
                          : 'bg-slate-100 border-slate-300 text-slate-500'
                      }`}
                    >
                      <span className="text-[11px] opacity-70">({q.number})</span>
                      <span>{val || '_____'}</span>
                    </button>
                  );
                }

                // Open cloze: single-word text input
                return (
                  <span key={sIdx} className="inline-flex items-center mx-1 align-middle whitespace-nowrap">
                    <span className="text-[11px] font-black text-indigo-600 mr-1">({q.number})</span>
                    <input
                      type="text"
                      value={val}
                      onChange={(e) => setAnswer(qid, e.target.value)}
                      placeholder="1 word"
                      className="w-24 px-2 py-0.5 rounded-lg border-2 border-indigo-300 focus:border-sky-500 bg-white text-indigo-950 font-extrabold text-sm text-center"
                    />
                  </span>
                );
              })}
            </p>
          );
        })}
      </div>
    );
  };

  /* ---------------- LEFT PAGE ---------------- */
  const renderLeftPage = (part: ExamPart) => {
    return (
      <div className="space-y-4">
        <div className="flex flex-wrap items-center gap-2">
          <span className="px-3 py-1 rounded-full bg-indigo-700 text-white text-xs font-black">
            {part.partLabel} • {part.flyersPartTag}
          </span>
          <span className="px-2.5 py-0.5 rounded-full bg-amber-100 text-amber-900 text-[11px] font-extrabold">
            {mode === 'test' ? (isVi ? 'Thi thử' : 'Test') : isVi ? 'Luyện tập' : 'Practice'}
          </span>
        </div>

        <div>
          <h2 className="font-display text-xl sm:text-2xl font-extrabold text-indigo-950 leading-tight">
            {isVi ? part.titleVi : part.title}
          </h2>
          <p className="text-sm text-slate-600 font-semibold mt-1">
            {isVi ? part.instructionsVi : part.instructions}
          </p>
        </div>

        {/* Audio player for Listening parts */}
        {part.audioScript && (
          <AudioPlayer
            lines={part.audioScript}
            defaultRate={state.profile.audioRate}
            allowTranscript={mode === 'practice'}
            label={isVi ? 'Audio đề thi (giọng bản xứ)' : 'Exam Audio'}
          />
        )}

        {/* Example Box */}
        {part.exampleText && (
          <div className="rounded-2xl bg-amber-50 border-2 border-amber-200 px-3.5 py-2.5 text-sm">
            <span className="font-black text-amber-800 mr-1.5">Example:</span>
            <span className="text-slate-700 font-semibold">{part.exampleText}</span>
            {part.exampleAnswer && (
              <span className="ml-2 inline-block px-2 py-0.5 rounded-lg bg-amber-200/80 text-amber-950 font-extrabold text-xs">
                → {part.exampleAnswer}
              </span>
            )}
          </div>
        )}

        {/* Scenes */}
        {part.sceneKey && part.format !== 'speaking-differences' && (
          <SceneIllustration
            sceneKey={part.sceneKey}
            colourMap={colourMap}
            selectedObjectId={part.format === 'listen-colour' ? selectedColourObj : undefined}
            onSelectObject={
              part.format === 'listen-colour'
                ? (objId) => {
                    sfx.pop(state.profile.soundEnabled);
                    setSelectedColourObj(objId);
                    const matchingQ = part.questions.find(
                      (q) => q.kind === 'colour-item' && q.targetObjectId === objId
                    );
                    if (matchingQ) {
                      setAnswer(matchingQ.id, activeBrushColour);
                    }
                  }
                : undefined
            }
          />
        )}

        {/* Spot the difference side-by-side */}
        {part.format === 'speaking-differences' && part.sceneKey && part.sceneKeyRight && (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <SceneIllustration sceneKey={part.sceneKey} />
            <SceneIllustration sceneKey={part.sceneKeyRight} />
          </div>
        )}

        {/* Information Exchange cards */}
        {part.format === 'speaking-exchange' && part.infoCardLeft && part.infoCardRight && (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {[part.infoCardLeft, part.infoCardRight].map((card, i) => (
              <div
                key={i}
                className={`rounded-2xl p-3 border-2 ${
                  i === 0 ? 'bg-sky-50 border-sky-200' : 'bg-rose-50 border-rose-200'
                }`}
              >
                <h4 className="font-display font-extrabold text-sm text-indigo-950 mb-2">
                  {card.title}
                </h4>
                <div className="space-y-1 text-xs">
                  {card.rows.map((r) => (
                    <div key={r.label} className="flex justify-between gap-2 border-b border-black/5 pb-1">
                      <span className="font-bold text-slate-600">{r.label}:</span>
                      <span className="font-extrabold text-slate-900">{r.value}</span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Word Bank for Part 1 & Part 3 */}
        {part.wordBank && (
          <div className="rounded-2xl bg-indigo-50 border-2 border-indigo-200 p-3">
            <p className="text-xs font-black text-indigo-800 mb-2">
              {part.format === 'story-gap-fill'
                ? isVi
                  ? 'Hộp từ — Bấm chọn 1 từ rồi bấm vào chỗ trống bên phải!'
                  : 'Word Bank — Tap a word, then tap a blank!'
                : isVi
                ? 'Hộp từ vựng (bấm vào từ để nghe phát âm):'
                : 'Word Bank (tap any word to hear it):'}
            </p>
            <div className="flex flex-wrap gap-1.5">
              {part.wordBank.map((word) => {
                const isExampleWord =
                  Boolean(part.exampleAnswer) &&
                  part.exampleAnswer!.toLowerCase() === word.toLowerCase();
                const used = Object.values(answers).includes(word) || isExampleWord;
                const selected = selectedWordForBlank === word;
                return (
                  <button
                    key={word}
                    type="button"
                    onClick={() => {
                      if (part.format === 'story-gap-fill' && !isExampleWord) {
                        sfx.click(state.profile.soundEnabled);
                        setSelectedWordForBlank(selected ? null : word);
                      } else {
                        speakWord(word, state.profile.audioRate);
                      }
                    }}
                    className={`px-2.5 py-1 rounded-xl text-xs font-extrabold border-2 transition-all cursor-pointer flex items-center gap-1 ${
                      selected
                        ? 'bg-indigo-600 text-white border-indigo-700 scale-105 shadow'
                        : isExampleWord
                        ? 'bg-amber-100 text-amber-800 border-amber-300 line-through'
                        : used
                        ? 'bg-slate-200/80 text-slate-500 border-slate-300 line-through'
                        : 'bg-white text-indigo-900 border-indigo-200 hover:border-indigo-400'
                    }`}
                  >
                    {part.format !== 'story-gap-fill' && !isExampleWord && (
                      <Volume2 className="w-3 h-3 text-indigo-500 shrink-0" />
                    )}
                    <span>{word}</span>
                    {isExampleWord && <span className="text-[9px] no-underline">(Ex)</span>}
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {/* Dialogue options A-G */}
        {part.dialogueOptions && (
          <div className="space-y-1.5">
            <p className="text-xs font-black text-indigo-800">
              {isVi ? 'Các câu trả lời để lựa chọn (A–G):' : 'Choose from replies (A–G):'}
            </p>
            {part.dialogueOptions.map((opt) => (
              <div
                key={opt.id}
                className="flex items-start gap-2 rounded-xl bg-sky-50 border border-sky-200 px-3 py-2 text-xs sm:text-sm font-semibold text-slate-800"
              >
                <span className="w-6 h-6 rounded-lg bg-sky-600 text-white text-xs font-black flex items-center justify-center shrink-0">
                  {opt.id}
                </span>
                <span>{opt.text}</span>
              </div>
            ))}
          </div>
        )}

        {/* Reading passage for Part 5 */}
        {part.format === 'sentence-complete' && part.storyParagraphs && (
          <div className="rounded-2xl bg-amber-50/70 border-2 border-amber-200/80 p-4 space-y-2.5 text-[15px] leading-relaxed font-semibold text-slate-800">
            {part.storyTitle && (
              <h3 className="font-display text-lg font-extrabold text-indigo-900 text-center">
                {part.storyTitle}
              </h3>
            )}
            {part.storyParagraphs.map((p, i) => (
              <p key={i}>{p}</p>
            ))}
          </div>
        )}

        {/* Helpful balanced status + quick check card on Left Page */}
        <div className="rounded-2xl bg-slate-50 border border-slate-200 p-3 space-y-2.5">
          <div className="flex items-center justify-between gap-2">
            <span className="text-[11px] font-black text-slate-600 uppercase tracking-wide">
              {isVi ? 'Tiến độ phần này' : 'Part progress'}
            </span>
            <span className="text-xs font-black text-indigo-700">
              {part.questions.filter((q) => Boolean(answers[q.id]?.trim())).length}/{part.questions.length}
            </span>
          </div>
          <div className="flex flex-wrap gap-1.5">
            {part.questions.map((q) => {
              const filled = Boolean(answers[q.id]?.trim());
              const ok = showInstantCheck ? isQuestionCorrect(q, answers[q.id]) : null;
              return (
                <span
                  key={q.id}
                  className={`w-7 h-7 rounded-full text-xs font-black flex items-center justify-center border ${
                    showInstantCheck
                      ? ok
                        ? 'bg-emerald-500 border-emerald-600 text-white'
                        : 'bg-rose-500 border-rose-600 text-white'
                      : filled
                      ? 'bg-indigo-600 border-indigo-700 text-white'
                      : 'bg-white border-slate-300 text-slate-500'
                  }`}
                >
                  {q.number}
                </span>
              );
            })}
          </div>
          {mode === 'practice' && part.format !== 'picture-writing' && part.skill !== 'speaking' && (
            <button
              type="button"
              onClick={() => {
                sfx.click(state.profile.soundEnabled);
                setShowInstantCheck((v) => !v);
              }}
              className={`w-full py-1.5 rounded-xl text-xs font-extrabold transition-colors cursor-pointer ${
                showInstantCheck
                  ? 'bg-amber-100 text-amber-900 border border-amber-300'
                  : 'bg-emerald-600 hover:bg-emerald-700 text-white'
              }`}
            >
              {showInstantCheck
                ? isVi ? 'Ẩn chấm nhanh' : 'Hide Check'
                : isVi ? '✓ Kiểm tra nhanh phần này' : '✓ Check this part'}
            </button>
          )}
        </div>
      </div>
    );
  };

  /* ---------------- RIGHT PAGE ---------------- */
  const renderRightPage = (part: ExamPart) => {
    // Inline story fill modes (Part 3, Part 4, Part 6)
    if (part.format === 'story-gap-fill' || part.format === 'cloze-mcq' || part.format === 'open-cloze') {
      return (
        <div className="space-y-5">
          {renderInteractiveStory(part)}

          {part.extraTitleQuestion && (
            <div className="rounded-2xl bg-emerald-50 border-2 border-emerald-200 p-4 space-y-2.5">
              <p className="font-display font-extrabold text-sm text-emerald-950">
                ⭐ {part.extraTitleQuestion.prompt}
              </p>
              <div className="space-y-2">
                {part.extraTitleQuestion.options.map((opt) => {
                  const chosen = answers[part.extraTitleQuestion!.id] === opt.id;
                  return (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => {
                        sfx.click(state.profile.soundEnabled);
                        setAnswer(part.extraTitleQuestion!.id, opt.id);
                      }}
                      className={`w-full text-left px-3 py-2 rounded-xl border-2 text-sm font-bold cursor-pointer transition-colors ${
                        chosen
                          ? 'bg-emerald-500 text-white border-emerald-600 shadow'
                          : 'bg-white text-slate-800 border-emerald-200 hover:bg-emerald-100/60'
                      }`}
                    >
                      {opt.label}
                    </button>
                  );
                })}
              </div>
            </div>
          )}
        </div>
      );
    }

    // Listening Part 5 Interactive Colouring — SINGLE shared brush palette!
    if (part.format === 'listen-colour') {
      const brushHex = COLOUR_OPTIONS.find((c) => c.id === activeBrushColour)?.hex || '#EF4444';
      return (
        <div className="space-y-4">
          {/* Single clean paint palette */}
          <div className="rounded-2xl bg-indigo-50 border-2 border-indigo-200 p-3.5 space-y-2.5">
            <div className="flex items-center justify-between gap-2">
              <p className="text-xs font-black text-indigo-950">
                {isVi ? '1. Chọn màu cọ đang dùng:' : '1. Pick a brush colour:'}
              </p>
              <span className="px-2.5 py-0.5 rounded-full bg-white border border-indigo-200 text-[11px] font-black flex items-center gap-1.5 capitalize">
                <span className="w-3 h-3 rounded-full border border-black/20" style={{ background: brushHex }} />
                {activeBrushColour}
              </span>
            </div>
            <div className="flex flex-wrap gap-1.5">
              {COLOUR_OPTIONS.map((c) => (
                <button
                  key={c.id}
                  type="button"
                  onClick={() => {
                    sfx.click(state.profile.soundEnabled);
                    setActiveBrushColour(c.id);
                  }}
                  className={`px-3 py-1.5 rounded-full text-xs font-extrabold flex items-center gap-1.5 border-2 cursor-pointer transition-all ${
                    activeBrushColour === c.id
                      ? 'scale-105 border-indigo-900 bg-white shadow'
                      : 'border-transparent bg-white/75 hover:bg-white'
                  }`}
                >
                  <span
                    className="w-3.5 h-3.5 rounded-full border border-black/20"
                    style={{ background: c.hex }}
                  />
                  {c.label}
                </button>
              ))}
            </div>
          </div>

          {/* Object rows — tap to paint immediately with active brush! */}
          <div className="space-y-2">
            <p className="text-xs font-black text-slate-700">
              {isVi
                ? '2. Bấm thẳng vào đồ vật trong tranh (bên trái) hoặc danh sách dưới đây để tô màu:'
                : '2. Tap an object on the picture or list below to paint it:'}
            </p>
            {part.questions.map((q) => {
              if (q.kind === 'gap-fill') {
                const val = answers[q.id] || '';
                const ok = showInstantCheck ? isQuestionCorrect(q, val) : null;
                return (
                  <div
                    key={q.id}
                    className={`rounded-2xl px-3.5 py-3 border-2 space-y-2 ${
                      showInstantCheck
                        ? ok
                          ? 'bg-emerald-50 border-emerald-400'
                          : 'bg-rose-50 border-rose-400'
                        : 'bg-white border-indigo-200'
                    }`}
                  >
                    <p className="text-sm font-extrabold text-slate-900">
                      {q.number}. {q.prompt}
                    </p>
                    <input
                      type="text"
                      value={val}
                      onChange={(e) => setAnswer(q.id, e.target.value)}
                      placeholder={q.hint || (isVi ? 'Nhập từ nghe được...' : 'Type the word...')}
                      className="w-full px-3 py-2 rounded-xl bg-slate-50 border border-slate-300 text-sm font-bold text-slate-900 focus:outline-none focus:border-sky-500"
                    />
                    {showInstantCheck && !ok && (
                      <p className="text-xs font-black text-emerald-700">
                        {isVi ? 'Đáp án đúng:' : 'Answer:'} {q.correctAnswer}
                      </p>
                    )}
                  </div>
                );
              }
              if (q.kind !== 'colour-item') return null;
              const picked = answers[q.id] || '';
              const hex = COLOUR_OPTIONS.find((c) => c.id === picked)?.hex;
              const isSelected = selectedColourObj === q.targetObjectId;
              const ok = showInstantCheck ? isQuestionCorrect(q, picked) : null;
              return (
                <div
                  key={q.id}
                  onClick={() => {
                    sfx.pop(state.profile.soundEnabled);
                    setSelectedColourObj(q.targetObjectId);
                    setAnswer(q.id, activeBrushColour);
                  }}
                  className={`rounded-2xl px-3.5 py-2.5 border-2 cursor-pointer transition-all flex items-center justify-between gap-2 ${
                    showInstantCheck
                      ? ok
                        ? 'bg-emerald-50 border-emerald-400'
                        : 'bg-rose-50 border-rose-400'
                      : isSelected
                      ? 'bg-sky-50 border-sky-500 shadow-sm'
                      : 'bg-white border-slate-200 hover:border-indigo-300'
                  }`}
                >
                  <span className="text-sm font-extrabold text-slate-900">
                    {q.number}. {q.targetObjectLabel}
                  </span>
                  <div className="flex items-center gap-2 shrink-0">
                    {picked ? (
                      <span className="px-2.5 py-0.5 rounded-full bg-slate-100 border border-slate-200 text-xs font-black capitalize flex items-center gap-1.5">
                        <span className="w-3 h-3 rounded-full border border-black/20" style={{ background: hex }} />
                        {picked}
                      </span>
                    ) : (
                      <span className="text-[11px] font-bold text-slate-400">{isVi ? 'Chạm để tô' : 'Tap to paint'}</span>
                    )}
                    {showInstantCheck && !ok && (
                      <span className="text-[11px] font-black text-emerald-700">→ {q.correctAnswer}</span>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      );
    }

    // All other question lists
    return (
      <div className="space-y-4">
        {part.questions.map((q) => {
          const val = answers[q.id] || '';

          if (q.kind === 'mcq') {
            const hasScenes = q.options.some((o) => o.sceneKey);
            return (
              <div key={q.id} className="rounded-2xl bg-slate-50 border border-slate-200 p-3.5 space-y-2.5">
                <p className="text-sm sm:text-[15px] font-extrabold text-slate-900">
                  <span className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-indigo-700 text-white text-xs font-black mr-2">
                    {q.number}
                  </span>
                  {q.prompt}
                </p>
                <div className={`grid gap-2 ${hasScenes ? 'grid-cols-3' : 'grid-cols-1 sm:grid-cols-3'}`}>
                  {q.options.map((opt) => {
                    const chosen = val === opt.id;
                    return (
                      <button
                        key={opt.id}
                        type="button"
                        onClick={() => {
                          sfx.click(state.profile.soundEnabled);
                          setAnswer(q.id, chosen ? '' : opt.id);
                        }}
                        className={`rounded-xl p-2.5 border-2 text-center transition-all cursor-pointer flex flex-col items-center gap-1.5 ${
                          chosen
                            ? 'bg-sky-100 border-sky-500 text-sky-950 shadow-sm scale-[1.02]'
                            : 'bg-white border-slate-200 text-slate-700 hover:border-indigo-300'
                        }`}
                      >
                        {opt.sceneKey && <SceneIllustration sceneKey={opt.sceneKey} />}
                        {!opt.sceneKey && opt.sublabel && (
                          <span className="text-2xl leading-none">{opt.sublabel}</span>
                        )}
                        <span className="text-xs sm:text-sm font-extrabold leading-tight">
                          {opt.label}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            );
          }

          if (q.kind === 'word-match') {
            return (
              <div key={q.id} className="rounded-2xl bg-slate-50 border border-slate-200 p-3 flex flex-col sm:flex-row sm:items-center justify-between gap-2.5">
                <p className="text-sm font-bold text-slate-800 flex-1">
                  <span className="font-black text-indigo-700 mr-1.5">{q.number}.</span>
                  {q.prompt}
                </p>
                <select
                  value={val}
                  onChange={(e) => setAnswer(q.id, e.target.value)}
                  className={`px-3 py-2 rounded-xl border-2 text-xs sm:text-sm font-extrabold cursor-pointer min-w-[155px] ${
                    val ? 'bg-violet-50 border-violet-500 text-violet-950' : 'bg-white border-slate-300 text-slate-500'
                  }`}
                >
                  <option value="">{isVi ? '-- Chọn từ --' : '-- Pick word --'}</option>
                  {(part.wordBank || [])
                    .filter((w) => !part.exampleAnswer || w.toLowerCase() !== part.exampleAnswer.toLowerCase())
                    .map((w) => (
                      <option key={w} value={w}>
                        {w}
                      </option>
                    ))}
                </select>
              </div>
            );
          }

          if (q.kind === 'dialogue-match') {
            return (
              <div key={q.id} className="rounded-2xl bg-slate-50 border border-slate-200 p-3 flex flex-col sm:flex-row sm:items-center justify-between gap-2.5">
                <p className="text-sm font-bold text-slate-800 flex-1">
                  <span className="font-black text-indigo-700 mr-1.5">{q.number}. {q.speakerName}:</span>
                  {q.prompt}
                </p>
                <select
                  value={val}
                  onChange={(e) => setAnswer(q.id, e.target.value)}
                  className={`px-3 py-2 rounded-xl border-2 text-sm font-extrabold cursor-pointer w-28 ${
                    val ? 'bg-sky-100 border-sky-500 text-sky-950' : 'bg-white border-slate-300 text-slate-500'
                  }`}
                >
                  <option value="">A–G</option>
                  {(part.dialogueOptions || []).map((o) => (
                    <option key={o.id} value={o.id}>
                      {o.id}
                    </option>
                  ))}
                </select>
              </div>
            );
          }

          if (q.kind === 'gap-fill') {
            return (
              <div key={q.id} className="rounded-2xl bg-slate-50 border border-slate-200 p-3.5 space-y-1.5">
                <label className="text-sm font-extrabold text-slate-900 flex items-center justify-between gap-2">
                  <span>
                    <span className="font-black text-indigo-700 mr-1.5">{q.number}.</span>
                    {q.prompt}
                  </span>
                  {mode === 'practice' && q.hint && (
                    <span className="text-[11px] font-bold text-amber-700 bg-amber-100 px-2 py-0.5 rounded-full">
                      Gợi ý: {q.hint}
                    </span>
                  )}
                </label>
                <input
                  type="text"
                  value={val}
                  onChange={(e) => setAnswer(q.id, e.target.value)}
                  placeholder={isVi ? 'Nhập câu trả lời...' : 'Type your answer...'}
                  className="w-full px-3.5 py-2 rounded-xl border-2 border-indigo-200 focus:border-sky-500 bg-white text-sm font-extrabold text-indigo-950"
                />
              </div>
            );
          }

          if (q.kind === 'sentence-complete') {
            const ok = showInstantCheck ? isQuestionCorrect(q, val) : null;
            return (
              <div
                key={q.id}
                className={`rounded-2xl border p-3.5 text-sm font-bold text-slate-800 leading-8 ${
                  showInstantCheck
                    ? ok
                      ? 'bg-emerald-50 border-emerald-400'
                      : 'bg-rose-50 border-rose-400'
                    : 'bg-slate-50 border-slate-200'
                }`}
              >
                <span className="font-black text-indigo-700 mr-1.5">{q.number}.</span>
                <span>{q.before} </span>
                <span className="whitespace-nowrap">
                  <input
                    type="text"
                    value={val}
                    onChange={(e) => setAnswer(q.id, e.target.value)}
                    placeholder="1–4 words"
                    className="w-36 sm:w-40 px-2.5 py-0.5 rounded-lg border-2 border-indigo-300 focus:border-sky-500 bg-white text-sm font-extrabold text-indigo-950"
                  />
                  {q.after && <span>{q.after.startsWith('.') ? q.after : ` ${q.after}`}</span>}
                </span>
                {showInstantCheck && !ok && (
                  <span className="ml-2 inline-block text-xs font-black text-emerald-700">
                    (→ {q.correctAnswer})
                  </span>
                )}
              </div>
            );
          }

          if (q.kind === 'writing-story') {
            const wc = val.trim() ? val.trim().split(/\s+/).length : 0;
            const metMin = wc >= q.minWords;
            return (
              <div key={q.id} className="space-y-3">
                <p className="text-sm font-extrabold text-slate-900">{q.prompt}</p>
                <div className="flex flex-wrap gap-1.5">
                  <span className="text-xs font-black text-indigo-700 mr-1">{isVi ? 'Từ gợi ý:' : 'Keywords:'}</span>
                  {q.suggestedKeywords.map((kw) => (
                    <button
                      key={kw}
                      type="button"
                      onClick={() => setAnswer(q.id, `${val}${val && !val.endsWith(' ') ? ' ' : ''}${kw} `)}
                      className="px-2 py-0.5 rounded-full bg-amber-100 hover:bg-amber-200 text-amber-900 text-xs font-extrabold cursor-pointer"
                    >
                      + {kw}
                    </button>
                  ))}
                </div>

                {/* Offline Cambridge Flyers Sentence Frames & Connectors */}
                <div className="rounded-2xl bg-sky-50/90 border border-sky-200 p-3 space-y-2">
                  <div className="space-y-1">
                    <p className="text-[11px] font-black text-sky-900 uppercase tracking-wide">
                      {isVi ? 'Khung câu mở đầu, cao trào & kết bài (chạm để chèn)' : 'Story sentence starters (tap to insert)'}
                    </p>
                    <div className="flex flex-wrap gap-1.5">
                      {[
                        'One sunny morning, ',
                        'First, ',
                        'Suddenly, ',
                        'Next, ',
                        'In the end, ',
                        'Everyone felt very happy because ',
                      ].map((starter) => (
                        <button
                          key={starter}
                          type="button"
                          onClick={() => setAnswer(q.id, `${val}${val && !val.endsWith(' ') && !val.endsWith('\n') ? ' ' : ''}${starter}`)}
                          className="px-2.5 py-1 rounded-lg bg-white hover:bg-sky-100 border border-sky-200 text-sky-900 text-[11px] font-bold cursor-pointer transition-colors"
                        >
                          + {starter.trim()}
                        </button>
                      ))}
                    </div>
                  </div>
                  <div className="flex flex-wrap items-center gap-1.5 pt-1 border-t border-sky-200/70">
                    <span className="text-[11px] font-black text-indigo-800 mr-0.5">
                      {isVi ? 'Từ nối A2:' : 'Connectors:'}
                    </span>
                    {['because', 'so', 'then', 'while', 'when', 'but', 'and'].map((conn) => (
                      <button
                        key={conn}
                        type="button"
                        onClick={() => setAnswer(q.id, `${val}${val && !val.endsWith(' ') ? ' ' : ''}${conn} `)}
                        className="px-2 py-0.5 rounded-md bg-indigo-100 hover:bg-indigo-200 text-indigo-900 text-[11px] font-extrabold cursor-pointer transition-colors"
                      >
                        {conn}
                      </button>
                    ))}
                  </div>
                </div>
                <textarea
                  rows={5}
                  value={val}
                  onChange={(e) => setAnswer(q.id, e.target.value)}
                  placeholder="One sunny morning, Milo went to the beach..."
                  className="w-full rounded-2xl border-2 border-indigo-200 focus:border-sky-500 p-3 text-sm font-semibold text-slate-900 bg-white leading-relaxed"
                />
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-extrabold">
                  <span className={metMin ? 'text-emerald-600' : 'text-amber-600'}>
                    {wc}/{q.minWords} {isVi ? 'từ tối thiểu' : 'min words'} {metMin ? '✅' : ''}
                  </span>
                  <button
                    type="button"
                    disabled={wc < 5 || aiLoadingQid === q.id}
                    onClick={() => handleGradeWritingAi(q, val)}
                    className={`px-4 py-1.5 rounded-full text-xs font-extrabold flex items-center gap-1.5 shadow transition-all ${
                      wc < 5
                        ? 'bg-slate-200 text-slate-400 cursor-not-allowed'
                        : 'bg-gradient-to-r from-indigo-600 to-violet-600 hover:brightness-110 text-white cursor-pointer'
                    }`}
                  >
                    {aiLoadingQid === q.id ? (
                      <Loader2 className="w-3.5 h-3.5 animate-spin" />
                    ) : (
                      <Sparkles className="w-3.5 h-3.5 text-amber-300" />
                    )}
                    {aiLoadingQid === q.id
                      ? isVi ? 'Đang chấm...' : 'Grading...'
                      : isVi ? 'Chấm bài nhanh (Chuẩn Flyers)' : 'Quick Flyers Check'}
                  </button>
                </div>
                {aiFeedbacks[q.id] && <AiFeedbackCard feedback={aiFeedbacks[q.id]} isVi={isVi} />}
                <div className="rounded-2xl bg-indigo-50 border border-indigo-200 p-3 space-y-1 text-xs text-slate-700">
                  <p className="font-black text-indigo-900 mb-1">📋 Checklist đạt 5 Khiên:</p>
                  {q.checklistVi.map((c, i) => (
                    <p key={i} className="font-semibold">• {c}</p>
                  ))}
                </div>
              </div>
            );
          }

          if (q.kind === 'speaking-task') {
            const isRec = recordingQid === q.id;
            const recUrl = recordedUrls[q.id];
            const done = val === 'completed' || val.startsWith('recorded:');
            return (
              <div key={q.id} className="rounded-2xl bg-rose-50/70 border-2 border-rose-200 p-4 space-y-3">
                <p className="text-sm sm:text-base font-extrabold text-rose-950">
                  <span className="font-black text-rose-600 mr-1.5">{q.number}.</span>
                  {q.prompt}
                </p>

                {/* Helpful phrases */}
                <div className="flex flex-wrap gap-1.5">
                  {q.keyPhrases.map((ph, i) => (
                    <span
                      key={i}
                      className="px-2.5 py-1 rounded-xl bg-white border border-rose-200 text-xs font-bold text-slate-700"
                    >
                      “{ph}”
                    </span>
                  ))}
                </div>

                {/* Offline Speaking Frame & Connectors Coach */}
                <div className="rounded-xl bg-white/85 border border-rose-200/80 p-2.5 space-y-1.5 text-[11px]">
                  <p className="font-black text-rose-900 uppercase tracking-wide">
                    {isVi ? 'Mẹo khung câu & từ nối chuẩn Flyers (chạm để nghe mẫu)' : 'Flyers speaking frames (tap to listen)'}
                  </p>
                  <div className="flex flex-wrap gap-1.5">
                    {(currentPart.flyersPartTag.includes('P1') || currentPart.format === 'speaking-differences'
                      ? [
                          'In my picture, ..., but in your picture, ...',
                          'Here there is ..., whereas there are ...',
                        ]
                      : currentPart.flyersPartTag.includes('P3') || currentPart.format === 'speaking-story'
                      ? [
                          'First, ... Next, ... Suddenly, ...',
                          'Finally, they feel happy because ...',
                        ]
                      : currentPart.flyersPartTag.includes('P2') || currentPart.format === 'speaking-exchange'
                      ? [
                          'Where is it? / What time does it open?',
                          'How much is it? / Is it near the ...?',
                        ]
                      : [
                          'I usually ... because it is fun.',
                          'My favourite ... is ..., and I also like ...',
                        ]
                    ).map((frame) => (
                      <button
                        key={frame}
                        type="button"
                        onClick={() => speakWord(frame.replace(/\.\.\./g, ' '), state.profile.audioRate, 'Girl')}
                        className="px-2.5 py-1 rounded-lg bg-rose-50 hover:bg-rose-100 border border-rose-200 text-rose-900 font-bold cursor-pointer text-left"
                      >
                        🔊 {frame}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Controls */}
                <div className="flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    onClick={() => handleRecordToggle(q.id)}
                    className={`px-4 py-2 rounded-full text-xs font-extrabold flex items-center gap-1.5 cursor-pointer shadow ${
                      isRec
                        ? 'bg-red-600 text-white animate-pulse'
                        : 'bg-rose-500 hover:bg-rose-600 text-white'
                    }`}
                  >
                    {isRec ? <Square className="w-3.5 h-3.5 fill-current" /> : <Mic className="w-4 h-4" />}
                    {isRec ? (isVi ? 'Dừng thu âm' : 'Stop') : isVi ? 'Thu âm giọng con' : 'Record Voice'}
                  </button>

                  <button
                    type="button"
                    onClick={() => speakWord(q.sampleAnswer, state.profile.audioRate, 'Girl')}
                    className="px-3.5 py-2 rounded-full bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-extrabold flex items-center gap-1.5 cursor-pointer"
                  >
                    <Volume2 className="w-4 h-4" />
                    {isVi ? 'Nghe câu mẫu' : 'Model Answer'}
                  </button>

                  <button
                    type="button"
                    onClick={() => {
                      sfx.correct(state.profile.soundEnabled);
                      setAnswer(q.id, val.startsWith('recorded:') ? val : 'completed');
                    }}
                    className={`px-3.5 py-2 rounded-full text-xs font-extrabold flex items-center gap-1 cursor-pointer ${
                      done
                        ? 'bg-emerald-500 text-white'
                        : 'bg-white border-2 border-emerald-400 text-emerald-700 hover:bg-emerald-50'
                    }`}
                  >
                    <CheckCircle2 className="w-4 h-4" />
                    {done ? (isVi ? 'Đã hoàn thành' : 'Done') : isVi ? 'Đánh dấu đã nói xong' : 'Mark Practised'}
                  </button>

                  <button
                    type="button"
                    disabled={aiLoadingQid === q.id || (!recordedBlobs[q.id] && !(transcripts[q.id] || '').trim())}
                    onClick={() => handleGradeSpeakingAi(q)}
                    className={`px-3.5 py-2 rounded-full text-xs font-extrabold flex items-center gap-1.5 shadow ${
                      !recordedBlobs[q.id] && !(transcripts[q.id] || '').trim()
                        ? 'bg-slate-200 text-slate-400 cursor-not-allowed'
                        : 'bg-gradient-to-r from-indigo-600 to-violet-600 text-white cursor-pointer'
                    }`}
                  >
                    {aiLoadingQid === q.id ? (
                      <Loader2 className="w-3.5 h-3.5 animate-spin" />
                    ) : (
                      <Sparkles className="w-3.5 h-3.5 text-amber-300" />
                    )}
                    {aiLoadingQid === q.id
                      ? isVi ? 'Đang chấm...' : 'Checking...'
                      : isVi ? 'Nhận xét nhanh (Offline)' : 'Quick Offline Review'}
                  </button>
                </div>

                {transcripts[q.id] && (
                  <p className="text-xs bg-white/80 rounded-xl px-3 py-1.5 border border-rose-100 text-slate-700 font-semibold">
                    <span className="font-black text-indigo-700 mr-1">Nhận diện:</span>“{transcripts[q.id]}”
                  </p>
                )}

                {aiFeedbacks[q.id] && <AiFeedbackCard feedback={aiFeedbacks[q.id]} isVi={isVi} />}

                {micError && <p className="text-xs font-bold text-amber-800">{micError}</p>}

                {recUrl && (
                  <div className="rounded-xl bg-white p-2 border border-rose-200">
                    <p className="text-[11px] font-bold text-slate-500 mb-1">
                      {isVi ? '🎧 Nghe lại bản thu của con:' : '🎧 Your recording:'}
                    </p>
                    <audio controls src={recUrl} className="w-full h-9" />
                  </div>
                )}

                <details className="rounded-xl bg-white/80 border border-rose-200 p-2.5 text-xs">
                  <summary className="font-black text-indigo-800 cursor-pointer">
                    {isVi ? 'Xem bài nói mẫu & mẹo đạt điểm cao' : 'Show model answer & tip'}
                  </summary>
                  <p className="mt-2 font-semibold text-slate-800 leading-relaxed">“{q.sampleAnswer}”</p>
                  <p className="mt-1.5 font-bold text-emerald-700">💡 {q.followUpTipVi}</p>
                </details>
              </div>
            );
          }

          return null;
        })}
      </div>
    );
  };

  return (
    <div
      className="min-h-screen flex flex-col relative transition-all duration-300"
      style={{ background: theme.bgStyle }}
    >
      {/* Lights-off focus overlay */}
      {lightsOff && (
        <div
          className="fixed inset-0 bg-[#050311]/72 pointer-events-none z-10 transition-opacity"
          aria-hidden="true"
        />
      )}

      {/* Top Exam Chrome */}
      <header className="relative z-30 px-3 sm:px-6 pt-3 pb-2">
        <div className="max-w-7xl mx-auto glass-pill rounded-2xl px-3 sm:px-4 py-2 flex flex-wrap items-center justify-between gap-2">
          {/* Left: Exit + Title */}
          <div className="flex items-center gap-2 min-w-0">
            <button
              type="button"
              onClick={() => setShowExitConfirm(true)}
              className="w-9 h-9 rounded-full bg-white/15 hover:bg-white/25 flex items-center justify-center text-white cursor-pointer shrink-0"
              title="Thoát bài thi"
            >
              <ArrowLeft className="w-4 h-4" />
            </button>
            <div className="min-w-0">
              <h1 className="font-display text-sm sm:text-base font-extrabold text-white truncate">
                {isVi ? exam.titleVi : exam.title}
              </h1>
              <p className="text-[11px] font-bold text-sky-200">
                {isVi ? `Đã làm ${answeredCount}/${allQuestionIds.length} câu` : `${answeredCount}/${allQuestionIds.length} done`}
              </p>
            </div>
          </div>

          {/* Center: Milo riding along progress bar */}
          <div className="hidden md:flex items-center gap-2 flex-1 max-w-xs mx-3">
            <div className="relative w-full h-3 rounded-full bg-white/15 overflow-visible">
              <div
                className="h-full rounded-full bg-gradient-to-r from-sky-400 via-emerald-400 to-amber-300 transition-all duration-300"
                style={{ width: `${Math.max(4, progressPct)}%` }}
              />
              <div
                className="absolute -top-5 -translate-x-1/2 transition-all duration-300 pointer-events-none"
                style={{ left: `${Math.min(96, Math.max(6, progressPct))}%` }}
              >
                <Mascot mood={progressPct === 100 ? 'cheer' : 'happy'} hatId={state.profile.activeHatId} size={34} />
              </div>
            </div>
            <span className="text-xs font-black text-amber-300 w-9 text-right">{progressPct}%</span>
          </div>

          {/* Right: Controls + Timer */}
          <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
            <button
              type="button"
              onClick={() => setLightsOff((v) => !v)}
              className={`w-9 h-9 rounded-full flex items-center justify-center cursor-pointer transition-colors ${
                lightsOff ? 'bg-amber-400 text-amber-950' : 'bg-white/15 text-white hover:bg-white/25'
              }`}
              title="Bật/tắt chế độ đèn tập trung"
            >
              <Lightbulb className="w-4 h-4" />
            </button>

            <div className="relative">
              <button
                type="button"
                onClick={() => setShowThemePicker((v) => !v)}
                className="w-9 h-9 rounded-full bg-white/15 hover:bg-white/25 flex items-center justify-center text-white cursor-pointer"
                title="Chọn hình nền phòng thi"
              >
                <Palette className="w-4 h-4" />
              </button>
              {showThemePicker && (
                <div className="absolute right-0 mt-2 w-60 rounded-2xl bg-[#20144C] border border-white/20 p-3 shadow-2xl z-50">
                  <p className="text-xs font-black text-purple-100 mb-2">
                    {isVi ? 'Chọn hình nền phòng thi' : 'Room Theme'}
                  </p>
                  <div className="grid grid-cols-2 gap-1.5">
                    {EXAM_THEMES.map((t) => {
                      const unlocked = state.unlockedThemeIds.includes(t.id);
                      const active = state.profile.activeThemeId === t.id;
                      return (
                        <button
                          key={t.id}
                          type="button"
                          disabled={!unlocked}
                          onClick={() => {
                            onChangeTheme(t.id);
                            setShowThemePicker(false);
                          }}
                          className={`rounded-xl p-1.5 text-left border text-[11px] font-bold flex items-center gap-1.5 ${
                            active
                              ? 'border-amber-400 bg-white/15 text-white'
                              : unlocked
                              ? 'border-white/10 bg-white/5 text-purple-100 hover:bg-white/15 cursor-pointer'
                              : 'border-white/5 bg-black/20 text-white/35 cursor-not-allowed'
                          }`}
                        >
                          <span
                            className="w-4 h-4 rounded-full shrink-0 border border-white/40"
                            style={{ background: t.swatch }}
                          />
                          <span className="truncate">{isVi ? t.nameVi : t.nameEn}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}
            </div>

            <button
              type="button"
              onClick={toggleFullscreen}
              className="hidden sm:flex w-9 h-9 rounded-full bg-white/15 hover:bg-white/25 items-center justify-center text-white cursor-pointer"
              title="Toàn màn hình"
            >
              {isFullscreen ? <Minimize2 className="w-4 h-4" /> : <Maximize2 className="w-4 h-4" />}
            </button>

            <div
              className={`px-3 py-1.5 rounded-full text-xs sm:text-sm font-black flex items-center gap-1.5 shadow ${
                mode === 'test' && remainingSec < 120
                  ? 'bg-[#FF5E5B] text-white animate-pulse'
                  : 'bg-white text-[#2B1B68]'
              }`}
            >
              <Clock className="w-4 h-4" />
              <span>{mode === 'test' ? formatTime(remainingSec) : formatTime(elapsedSec)}</span>
            </div>

            <button
              type="button"
              onClick={() => {
                sfx.click(state.profile.soundEnabled);
                setShowConfirmSubmit(true);
              }}
              className="btn-3d btn-3d-gold px-3.5 py-1.5 rounded-full font-display font-extrabold text-xs sm:text-sm flex items-center gap-1 cursor-pointer"
              title="Nộp bài ngay"
            >
              <Send className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">{isVi ? 'Nộp bài' : 'Submit'}</span>
            </button>
          </div>

          {/* Mobile slim progress bar inside header */}
          <div className="md:hidden w-full flex items-center gap-2 pt-1">
            <div className="flex-1 h-2 rounded-full bg-white/15 overflow-hidden">
              <div
                className="h-full rounded-full bg-gradient-to-r from-sky-400 via-emerald-400 to-amber-300 transition-all duration-300"
                style={{ width: `${Math.max(4, progressPct)}%` }}
              />
            </div>
            <span className="text-[11px] font-black text-amber-300">{progressPct}%</span>
          </div>
        </div>
      </header>

      {/* Center Open-Book 2-Page Spread */}
      <main className="relative z-20 flex-1 max-w-7xl w-full mx-auto px-3 sm:px-6 py-2 flex flex-col justify-center">
        <div className="book-shell w-full">
          <div className="grid grid-cols-1 lg:grid-cols-2 rounded-[18px] overflow-hidden min-h-[540px] max-h-[76vh] lg:max-h-[74vh]">
            {/* Left Page */}
            <div className="book-page book-spine-left paper-scroll p-4 sm:p-6 overflow-y-auto border-b lg:border-b-0 lg:border-r border-amber-900/10">
              {renderLeftPage(currentPart)}
            </div>

            {/* Right Page */}
            <div className="book-page book-spine-right paper-scroll p-4 sm:p-6 overflow-y-auto">
              {renderRightPage(currentPart)}
            </div>
          </div>
        </div>

        {/* Bottom Navigation Bar — mobile-safe with live answered badges */}
        <div className="mt-4 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-2.5 px-1">
          {/* Part tabs (horizontally scrollable cleanly on mobile) */}
          <div className="order-1 sm:order-2 flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-0.5 justify-start sm:justify-center">
            {activeParts.map((p, idx) => {
              const pTotal = p.questions.length + (p.extraTitleQuestion ? 1 : 0);
              const pDone =
                p.questions.filter((q) => Boolean(answers[q.id]?.trim())).length +
                (p.extraTitleQuestion && answers[p.extraTitleQuestion.id]?.trim() ? 1 : 0);
              const allDone = pDone === pTotal && pTotal > 0;
              return (
                <button
                  key={p.id}
                  type="button"
                  onClick={() => {
                    sfx.flip(state.profile.soundEnabled);
                    setPartIdx(idx);
                  }}
                  className={`px-3 py-1.5 rounded-full text-xs font-black cursor-pointer transition-all shrink-0 flex items-center gap-1.5 ${
                    idx === partIdx
                      ? 'bg-amber-400 text-amber-950 scale-[1.03] shadow'
                      : allDone
                      ? 'bg-emerald-500/85 text-white shadow-sm'
                      : 'glass-pill text-purple-100 hover:bg-white/20'
                  }`}
                >
                  <span>{p.partLabel}</span>
                  <span
                    className={`text-[10px] px-1.5 py-0.5 rounded-full font-extrabold ${
                      idx === partIdx ? 'bg-amber-950/15 text-amber-950' : 'bg-black/20 text-white'
                    }`}
                  >
                    {pDone}/{pTotal}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Prev / Next buttons row on mobile, flanked on desktop */}
          <div className="order-2 sm:order-1 flex items-center justify-between gap-2 sm:contents">
            <button
              type="button"
              disabled={partIdx === 0}
              onClick={() => {
                sfx.flip(state.profile.soundEnabled);
                setPartIdx((i) => Math.max(0, i - 1));
              }}
              className={`sm:order-1 px-4 py-2.5 rounded-full font-display font-extrabold text-sm flex items-center gap-1.5 shrink-0 ${
                partIdx === 0
                  ? 'bg-slate-900/35 text-white/65 border border-white/20 cursor-not-allowed'
                  : 'glass-pill text-white hover:bg-white/20 cursor-pointer'
              }`}
            >
              <ArrowLeft className="w-4 h-4" />
              <span>{isVi ? 'Phần trước' : 'Prev'}</span>
            </button>

            {partIdx < activeParts.length - 1 ? (
              <button
                type="button"
                onClick={() => {
                  sfx.flip(state.profile.soundEnabled);
                  setPartIdx((i) => i + 1);
                }}
                className="sm:order-3 btn-3d btn-3d-cyan px-5 py-2.5 rounded-full font-display font-extrabold text-sm flex items-center gap-1.5 shrink-0 cursor-pointer"
              >
                <span>{isVi ? 'Phần tiếp' : 'Next'}</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            ) : (
              <button
                type="button"
                onClick={() => {
                  sfx.click(state.profile.soundEnabled);
                  setShowConfirmSubmit(true);
                }}
                className="sm:order-3 btn-3d btn-3d-gold px-6 py-2.5 rounded-full font-display font-extrabold text-sm flex items-center gap-1.5 shrink-0 cursor-pointer"
              >
                <Send className="w-4 h-4" />
                <span>{isVi ? 'Nộp bài' : 'Submit'}</span>
              </button>
            )}
          </div>
        </div>
      </main>

      {/* Submit Confirmation Modal */}
      {showConfirmSubmit && (
        <div className="fixed inset-0 z-50 bg-[#0B0620]/75 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="w-full max-w-md rounded-[26px] bg-[#241655] border-2 border-white/20 p-6 text-center text-white shadow-2xl">
            <Mascot mood="happy" hatId={state.profile.activeHatId} size={80} className="mx-auto mb-2" />
            <h3 className="font-display text-2xl font-extrabold">
              {isVi ? 'Sẵn sàng nộp bài chưa?' : 'Ready to submit?'}
            </h3>
            <p className="text-sm text-purple-100 mt-2">
              {isVi
                ? `Con đã hoàn thành ${answeredCount}/${allQuestionIds.length} câu hỏi.`
                : `You answered ${answeredCount}/${allQuestionIds.length} questions.`}
              {answeredCount < allQuestionIds.length && (
                <span className="block text-amber-300 font-bold mt-1">
                  {isVi
                    ? `Vẫn còn ${allQuestionIds.length - answeredCount} câu chưa trả lời — có thể quay lại làm tiếp nhé!`
                    : `${allQuestionIds.length - answeredCount} question(s) are still blank.`}
                </span>
              )}
            </p>
            <div className="mt-5 flex items-center justify-center gap-3">
              <button
                type="button"
                onClick={() => setShowConfirmSubmit(false)}
                className="px-4 py-2.5 rounded-full bg-white/15 hover:bg-white/25 text-sm font-bold cursor-pointer"
              >
                {isVi ? 'Kiểm tra lại' : 'Review'}
              </button>
              <button
                type="button"
                onClick={() => {
                  stopSpeech();
                  onSubmit(answers, elapsedSec);
                }}
                className="btn-3d btn-3d-gold px-6 py-2.5 rounded-full font-display font-extrabold text-sm cursor-pointer"
              >
                {isVi ? 'Nộp bài ngay' : 'Submit Now'}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Exit Confirmation Modal */}
      {showExitConfirm && (
        <div className="fixed inset-0 z-50 bg-[#0B0620]/75 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="relative w-full max-w-sm rounded-[26px] bg-[#241655] border-2 border-white/20 p-6 text-center text-white shadow-2xl">
            <button
              type="button"
              onClick={() => setShowExitConfirm(false)}
              className="absolute top-4 right-4 text-white/50 hover:text-white"
            >
              <X className="w-5 h-5" />
            </button>
            <h3 className="font-display text-xl font-extrabold">
              {isVi ? 'Thoát khỏi bài thi?' : 'Exit this test?'}
            </h3>
            <p className="text-xs text-purple-100 mt-1.5">
              {isVi ? 'Tiến độ lần làm này sẽ chưa được lưu nếu con thoát ngay.' : 'Current answers will not be saved.'}
            </p>
            <div className="mt-5 flex justify-center gap-3">
              <button
                type="button"
                onClick={() => setShowExitConfirm(false)}
                className="btn-3d btn-3d-mint px-5 py-2 rounded-full text-sm font-extrabold cursor-pointer"
              >
                {isVi ? 'Làm tiếp' : 'Keep Going'}
              </button>
              <button
                type="button"
                onClick={() => {
                  stopSpeech();
                  onExit();
                }}
                className="px-4 py-2 rounded-full bg-rose-500/25 hover:bg-rose-500/40 text-rose-200 text-sm font-bold cursor-pointer"
              >
                {isVi ? 'Thoát' : 'Exit'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
