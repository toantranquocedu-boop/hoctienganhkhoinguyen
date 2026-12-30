import React, { useEffect, useState } from 'react';
import { FileText, Pause, Play, RotateCcw, Volume2 } from 'lucide-react';
import type { AudioLine } from '../types';
import { getBritishVoiceStatus, isSpeechSupported, speakDialogue, stopSpeech } from '../utils/audio';

interface AudioPlayerProps {
  lines: AudioLine[];
  defaultRate?: number;
  allowTranscript?: boolean;
  label?: string;
}

export const AudioPlayer: React.FC<AudioPlayerProps> = ({
  lines,
  defaultRate = 0.92,
  allowTranscript = true,
  label = 'Nghe bài đọc',
}) => {
  const [isPlaying, setIsPlaying] = useState(false);
  const [activeLine, setActiveLine] = useState(-1);
  const [rate, setRate] = useState(defaultRate);
  const [showTranscript, setShowTranscript] = useState(false);
  const [playCount, setPlayCount] = useState(0);
  const [voiceInfo, setVoiceInfo] = useState(() => getBritishVoiceStatus('Narrator'));
  const supported = isSpeechSupported();

  useEffect(() => {
    if (!supported) return;
    const syncVoice = () => setVoiceInfo(getBritishVoiceStatus('Narrator'));
    syncVoice();
    window.speechSynthesis.addEventListener?.('voiceschanged', syncVoice);
    return () => {
      window.speechSynthesis.removeEventListener?.('voiceschanged', syncVoice);
    };
  }, [supported]);

  useEffect(() => {
    return () => stopSpeech();
  }, [lines]);

  const handleToggle = () => {
    if (isPlaying) {
      stopSpeech();
      setIsPlaying(false);
      setActiveLine(-1);
      return;
    }
    setIsPlaying(true);
    setPlayCount((c) => c + 1);
    speakDialogue(lines, {
      rate,
      onLineChange: (idx) => setActiveLine(idx),
      onComplete: () => {
        setIsPlaying(false);
        setActiveLine(-1);
      },
      onError: () => {
        setIsPlaying(false);
        setActiveLine(-1);
      },
    });
  };

  const handleReplay = () => {
    stopSpeech();
    setIsPlaying(true);
    setPlayCount((c) => c + 1);
    speakDialogue(lines, {
      rate,
      startIndex: 0,
      onLineChange: (idx) => setActiveLine(idx),
      onComplete: () => {
        setIsPlaying(false);
        setActiveLine(-1);
      },
      onError: () => {
        setIsPlaying(false);
        setActiveLine(-1);
      },
    });
  };

  const cycleRate = () => {
    const next = rate === 0.78 ? 0.92 : rate === 0.92 ? 1.08 : 0.78;
    setRate(next);
    if (isPlaying) {
      stopSpeech();
      setIsPlaying(false);
      setActiveLine(-1);
    }
  };

  const rateLabel = rate <= 0.8 ? '0.8x' : rate >= 1.05 ? '1.1x' : '1.0x';
  const accentLabel = voiceInfo.isBritish
    ? 'Anh–Anh (en-GB)'
    : voiceInfo.voice
    ? 'Giọng tiếng Anh thiết bị'
    : 'Chuẩn en-GB';

  return (
    <div className="rounded-2xl bg-[#131C36] text-white p-3.5 shadow-lg border border-slate-700/80">
      <div className="flex flex-wrap items-center gap-3">
        <button
          type="button"
          onClick={handleToggle}
          className="w-11 h-11 rounded-full bg-amber-400 hover:bg-amber-300 text-amber-950 flex items-center justify-center shadow-md active:scale-95 transition-all shrink-0 cursor-pointer"
          aria-label={isPlaying ? 'Tạm dừng' : 'Phát audio'}
        >
          {isPlaying ? <Pause className="w-5 h-5 fill-current" /> : <Play className="w-5 h-5 fill-current ml-0.5" />}
        </button>

        <div className="flex-1 min-w-[150px]">
          <div className="flex flex-wrap items-center gap-x-2.5 gap-y-0.5 text-xs font-bold text-slate-200 mb-1.5">
            <span className="inline-flex items-center gap-1.5">
              <Volume2 className="w-3.5 h-3.5 text-sky-300" />
              <span>{label}</span>
            </span>
            <span
              className={`text-[11px] font-bold ${
                voiceInfo.isBritish ? 'text-emerald-300' : 'text-amber-300'
              }`}
              title={voiceInfo.voice ? `Giọng đang dùng: ${voiceInfo.voice.name} (${voiceInfo.voice.lang})` : 'Đang ưu tiên en-GB'}
            >
              · {accentLabel}
            </span>
            {playCount > 0 && (
              <span className="text-[11px] text-slate-400 tabular-nums">
                · Lượt {playCount}
              </span>
            )}
          </div>

          {/* Live animated equalizer */}
          <div className="flex items-end gap-1 h-4">
            {Array.from({ length: 18 }).map((_, i) => (
              <span
                key={i}
                className={`w-1 rounded-full bg-sky-400 transition-all ${
                  isPlaying ? 'eq-bar' : 'opacity-35'
                }`}
                style={{
                  height: isPlaying ? `${45 + ((i * 23) % 55)}%` : '28%',
                  animationDelay: `${(i % 5) * 0.12}s`,
                }}
              />
            ))}
            {isPlaying && activeLine >= 0 && (
              <span className="ml-2 text-[11px] font-bold text-amber-200 truncate">
                {lines[activeLine]?.speaker}…
              </span>
            )}
          </div>
        </div>

        <button
          type="button"
          onClick={cycleRate}
          className="px-2.5 py-1.5 rounded-xl bg-white/10 hover:bg-white/18 text-xs font-extrabold tabular-nums cursor-pointer transition-colors"
          title="Đổi tốc độ đọc"
        >
          {rateLabel}
        </button>

        <button
          type="button"
          onClick={handleReplay}
          className="p-2 rounded-xl bg-white/10 hover:bg-white/18 cursor-pointer transition-colors"
          title="Nghe lại từ đầu"
        >
          <RotateCcw className="w-4 h-4" />
        </button>

        {allowTranscript && (
          <button
            type="button"
            onClick={() => setShowTranscript((v) => !v)}
            className={`px-3 py-1.5 rounded-xl text-xs font-bold flex items-center gap-1.5 cursor-pointer transition-colors ${
              showTranscript ? 'bg-amber-400 text-amber-950' : 'bg-white/10 hover:bg-white/18 text-white'
            }`}
          >
            <FileText className="w-3.5 h-3.5" />
            <span>Lời thoại</span>
          </button>
        )}
      </div>

      {!supported && (
        <div className="mt-2.5 rounded-xl bg-amber-400/15 border border-amber-400/30 px-3 py-1.5 text-xs text-amber-100">
          Trình duyệt chưa hỗ trợ giọng đọc tự động — bé bấm “Lời thoại” để đọc nhé!
        </div>
      )}

      {showTranscript && allowTranscript && (
        <div className="mt-3 max-h-44 overflow-y-auto rounded-xl bg-slate-950/60 border border-white/10 p-2.5 space-y-1.5 text-xs leading-relaxed">
          {lines.map((line, i) => (
            <p
              key={i}
              className={`rounded-lg px-2.5 py-1.5 ${
                activeLine === i ? 'bg-amber-400/20 text-white font-bold border border-amber-300/30' : 'text-slate-200'
              }`}
            >
              <span className="font-extrabold text-sky-300 mr-1.5">{line.speaker}:</span>
              {line.text}
            </p>
          ))}
        </div>
      )}
    </div>
  );
};
