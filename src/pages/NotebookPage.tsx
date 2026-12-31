import React, { useMemo, useState } from 'react';
import { Bookmark, CheckCircle2, Clock, Plus, RotateCw, Volume2, X } from 'lucide-react';
import type { AppState, VocabItem, VocabReviewRating, VocabTopic } from '../types';
import { FLYERS_VOCAB, VOCAB_TOPICS } from '../data/vocabulary';
import { getDueVocabIds, getTodayKey } from '../utils/storage';
import { sfx, speakWord } from '../utils/audio';

type NotebookFilter = 'all' | 'saved' | 'mastered' | 'due' | VocabTopic;

interface NotebookPageProps {
  state: AppState;
  initialFilter?: NotebookFilter;
  onToggleSaved: (id: string) => void;
  onToggleMastered: (id: string) => void;
  onReviewVocab: (id: string, rating: VocabReviewRating) => void;
  onAddCustomWord: (item: VocabItem) => void;
}

function getReviewStatusLabel(
  nextReviewDate: string | undefined,
  box: number | undefined,
  todayKey: string,
  isVi: boolean
): string {
  if (!nextReviewDate) return isVi ? 'Chưa ôn lặp lại' : 'New card';
  const diffMs =
    new Date(`${nextReviewDate}T00:00:00`).getTime() - new Date(`${todayKey}T00:00:00`).getTime();
  const diffDays = Math.round(diffMs / 86400000);
  const boxNum = (box ?? 0) + 1;
  if (diffDays <= 0) return isVi ? `Hộp ${boxNum} · Cần ôn hôm nay` : `Box ${boxNum} · Due today`;
  if (diffDays === 1) return isVi ? `Hộp ${boxNum} · Ôn ngày mai` : `Box ${boxNum} · Tomorrow`;
  return isVi ? `Hộp ${boxNum} · Ôn sau ${diffDays} ngày` : `Box ${boxNum} · In ${diffDays}d`;
}

export const NotebookPage: React.FC<NotebookPageProps> = ({
  state,
  initialFilter,
  onToggleSaved,
  onToggleMastered,
  onReviewVocab,
  onAddCustomWord,
}) => {
  const isVi = state.profile.language === 'vi';
  const [filter, setFilter] = useState<NotebookFilter>(initialFilter || 'due');
  const [flippedIds, setFlippedIds] = useState<string[]>([]);
  const [showAdd, setShowAdd] = useState(false);

  // Add custom word form
  const [newWord, setNewWord] = useState('');
  const [newMeaning, setNewMeaning] = useState('');
  const [newExample, setNewExample] = useState('');

  const allVocab = useMemo(() => [...state.customVocab, ...FLYERS_VOCAB], [state.customVocab]);
  const todayKey = getTodayKey();
  const dueIds = useMemo(
    () =>
      getDueVocabIds(
        allVocab.map((v) => v.id),
        state.savedVocabIds,
        state.vocabReview,
        todayKey
      ),
    [allVocab, state.savedVocabIds, state.vocabReview, todayKey]
  );

  const filtered = allVocab.filter((w) => {
    if (filter === 'all') return true;
    if (filter === 'due') return dueIds.includes(w.id);
    if (filter === 'saved') return state.savedVocabIds.includes(w.id);
    if (filter === 'mastered') return state.masteredVocabIds.includes(w.id);
    return w.topic === filter;
  });

  const toggleFlip = (id: string) => {
    sfx.flip(state.profile.soundEnabled);
    setFlippedIds((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]));
  };

  const handleCreate = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newWord.trim() || !newMeaning.trim()) return;
    onAddCustomWord({
      id: `custom-${Date.now()}`,
      word: newWord.trim(),
      ipa: '',
      meaningVi: newMeaning.trim(),
      pos: 'word',
      topic: 'space',
      example: newExample.trim() || `I learned the word "${newWord.trim()}" today.`,
      exampleVi: 'Từ tự thêm vào Sổ tay của con.',
      emoji: '📝',
      level: 'A2',
      isCustom: true,
    });
    sfx.coin(state.profile.soundEnabled);
    setNewWord('');
    setNewMeaning('');
    setNewExample('');
    setShowAdd(false);
    setFilter('saved');
  };

  return (
    <main className="max-w-6xl mx-auto px-4 pt-4 pb-16 space-y-5">
      <div className="glass-panel rounded-[28px] p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="font-display text-2xl sm:text-4xl font-extrabold text-white">
            {isVi ? 'Sổ Tay Từ Vựng A2 Flyers' : 'Flyers Flashcard Notebook'}
          </h1>
          <p className="text-sm text-purple-100/85 mt-1 tabular-nums">
            {isVi
              ? `Tổng ${allVocab.length} từ chuẩn Cambridge • Đã thuộc ${state.masteredVocabIds.length} • Cần ôn hôm nay: ${dueIds.length}`
              : `${allVocab.length} Cambridge words • Mastered ${state.masteredVocabIds.length} • Due today: ${dueIds.length}`}
          </p>
        </div>

        <button
          type="button"
          onClick={() => setShowAdd(true)}
          className="btn-3d btn-3d-gold px-5 py-2.5 rounded-full font-display font-extrabold text-sm flex items-center justify-center gap-1.5 cursor-pointer shrink-0 whitespace-nowrap"
        >
          <Plus className="w-4 h-4 stroke-[3]" />
          {isVi ? 'Thêm từ mới' : 'Add Word'}
        </button>
      </div>

      {/* Spaced Repetition Due Banner */}
      <div className="rounded-2xl bg-sky-500/10 border border-sky-400/25 px-4 py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="flex items-start sm:items-center gap-2.5 text-xs sm:text-sm text-sky-100">
          <Clock className="w-4 h-4 text-sky-300 shrink-0 mt-0.5 sm:mt-0" />
          <span className="font-semibold">
            {dueIds.length > 0
              ? isVi
                ? `Hôm nay bé có ${dueIds.length} thẻ đến lịch nhắc ôn theo trí nhớ. Chạm lật thẻ và chọn mức nhớ ở mặt sau!`
                : `You have ${dueIds.length} cards due for spaced-repetition review today. Flip each card and rate recall!`
              : isVi
              ? `Xuất sắc! Bé đã hoàn thành hết thẻ cần ôn hôm nay. Khám phá thêm từ mới trong kho ${allVocab.length} từ nhé!`
              : `Great work! All due cards reviewed today. Explore more from ${allVocab.length} Flyers words!`}
          </span>
        </div>
        <button
          type="button"
          onClick={() => setFilter(dueIds.length > 0 ? 'due' : 'all')}
          className="px-3.5 py-1.5 rounded-xl bg-sky-400/20 hover:bg-sky-400/30 border border-sky-300/30 text-sky-200 text-xs font-extrabold cursor-pointer whitespace-nowrap shrink-0 self-start sm:self-auto"
        >
          {dueIds.length > 0
            ? isVi
              ? `Ôn ngay (${dueIds.length})`
              : `Review (${dueIds.length})`
            : isVi
            ? `Xem tất cả ${allVocab.length} từ`
            : `Browse ${allVocab.length} words`}
        </button>
      </div>

      <div className="flex flex-wrap gap-2">
        {[
          { id: 'due', label: `${isVi ? 'Cần ôn hôm nay' : 'Due today'} (${dueIds.length})` },
          { id: 'saved', label: `${isVi ? 'Đã lưu' : 'Saved'} (${state.savedVocabIds.length})` },
          { id: 'mastered', label: `${isVi ? 'Đã thuộc' : 'Mastered'} (${state.masteredVocabIds.length})` },
          { id: 'all', label: `${isVi ? 'Tất cả' : 'All'} (${allVocab.length})` },
        ].map((f) => (
          <button
            key={f.id}
            type="button"
            onClick={() => setFilter(f.id as typeof filter)}
            className={`px-3.5 py-1.5 rounded-xl text-xs font-extrabold cursor-pointer transition-colors whitespace-nowrap ${
              filter === f.id
                ? 'bg-amber-400 text-amber-950 shadow'
                : 'bg-white/6 border border-white/10 text-slate-200 hover:bg-white/12'
            }`}
          >
            {f.label}
          </button>
        ))}

        {VOCAB_TOPICS.map((t) => (
          <button
            key={t.id}
            type="button"
            onClick={() => setFilter(t.id)}
            className={`px-3 py-1.5 rounded-xl text-xs font-bold cursor-pointer transition-colors ${
              filter === t.id
                ? 'bg-sky-400 text-sky-950 shadow'
                : 'bg-white/6 border border-white/10 text-slate-300 hover:bg-white/12'
            }`}
          >
            {isVi ? t.labelVi : t.labelEn}
          </button>
        ))}
      </div>

      {/* Flashcards Grid */}
      {filtered.length === 0 ? (
        <div className="glass-panel rounded-3xl p-10 text-center text-purple-100 font-bold">
          {isVi
            ? `Chưa có từ nào ở mục này. Bấm chọn “Tất cả” để khám phá ${allVocab.length} từ Flyers nhé!`
            : `No words here yet. Switch to All to explore ${allVocab.length} Flyers words!`}
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {filtered.map((item) => {
            const flipped = flippedIds.includes(item.id);
            const saved = state.savedVocabIds.includes(item.id);
            const mastered = state.masteredVocabIds.includes(item.id);
            const reviewEntry = state.vocabReview?.[item.id];
            const reviewStatus = getReviewStatusLabel(
              reviewEntry?.nextReviewDate,
              reviewEntry?.box,
              todayKey,
              isVi
            );
            const isDue = dueIds.includes(item.id);

            return (
              <div key={item.id} className="perspective-1000 h-60">
                <div
                  className={`relative w-full h-full preserve-3d cursor-pointer ${
                    flipped ? 'rotate-y-180' : ''
                  }`}
                  onClick={() => toggleFlip(item.id)}
                >
                  {/* Front */}
                  <div className="absolute inset-0 backface-hidden rounded-3xl bg-[#FFFDF8] text-[#1E1B4B] p-4 shadow-xl border-2 border-amber-200 flex flex-col justify-between">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-[11px] font-black text-indigo-700 uppercase tracking-wide">
                        {item.pos} • {item.level}
                      </span>
                      <div className="flex items-center gap-1">
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            onToggleSaved(item.id);
                          }}
                          className={`p-1.5 rounded-full cursor-pointer ${saved ? 'text-amber-500 bg-amber-100' : 'text-slate-300 hover:text-amber-400'}`}
                          title="Lưu vào mục Đã lưu"
                        >
                          <Bookmark className={`w-4 h-4 ${saved ? 'fill-current' : ''}`} />
                        </button>
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            onToggleMastered(item.id);
                          }}
                          className={`p-1.5 rounded-full cursor-pointer ${mastered ? 'text-emerald-600 bg-emerald-100' : 'text-slate-300 hover:text-emerald-500'}`}
                          title="Đánh dấu Đã thuộc"
                        >
                          <CheckCircle2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>

                    <div className="text-center">
                      <span className="text-4xl block mb-1">{item.emoji}</span>
                      <h2 className="font-display text-2xl font-extrabold text-indigo-950 leading-none">
                        {item.word}
                      </h2>
                      {item.ipa && <p className="text-xs font-bold text-slate-500 mt-1">{item.ipa}</p>}
                      <p
                        className={`text-[10px] font-extrabold mt-1.5 ${
                          isDue ? 'text-rose-600' : 'text-emerald-700'
                        }`}
                      >
                        {reviewStatus}
                      </p>
                    </div>

                    <div className="flex items-center justify-between">
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          speakWord(item.word, state.profile.audioRate);
                        }}
                        className="px-3 py-1 rounded-full bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-extrabold flex items-center gap-1 cursor-pointer"
                      >
                        <Volume2 className="w-3.5 h-3.5" />
                        Nghe
                      </button>
                      <span className="text-[11px] font-bold text-slate-400 flex items-center gap-1">
                        <RotateCw className="w-3 h-3" /> Chạm lật thẻ
                      </span>
                    </div>
                  </div>

                  {/* Back */}
                  <div className="absolute inset-0 backface-hidden rotate-y-180 rounded-3xl bg-[#131C36] text-white p-4 shadow-xl border border-sky-400/50 flex flex-col justify-between gap-1.5">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-xs font-black text-sky-300">{item.word}</span>
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          speakWord(item.example, state.profile.audioRate);
                        }}
                        className="px-2 py-0.5 rounded-lg bg-white/10 hover:bg-white/18 text-[10px] font-extrabold flex items-center gap-1 cursor-pointer"
                      >
                        <Volume2 className="w-3 h-3 text-sky-300" /> Nghe câu
                      </button>
                    </div>

                    <div className="text-center space-y-1 my-auto">
                      <p className="font-display text-xl sm:text-2xl font-extrabold text-amber-300 leading-tight">
                        {item.meaningVi}
                      </p>
                      <p className="text-xs font-semibold text-slate-200 leading-snug">
                        “{item.example}”
                      </p>
                      <p className="text-[11px] text-sky-300/90 leading-snug">{item.exampleVi}</p>
                    </div>

                    {/* Spaced-Repetition 3-Button Recall Rating */}
                    <div className="grid grid-cols-3 gap-1.5 pt-1 border-t border-white/10">
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          onReviewVocab(item.id, 'again');
                          setFlippedIds((prev) => prev.filter((x) => x !== item.id));
                        }}
                        className="py-1.5 px-1 rounded-xl bg-rose-500/20 hover:bg-rose-500/35 border border-rose-400/40 text-rose-200 text-[10px] font-extrabold cursor-pointer leading-tight"
                      >
                        {isVi ? 'Quên rồi' : 'Again'}
                        <span className="block text-[9px] opacity-80">{isVi ? 'Hôm nay' : 'Today'}</span>
                      </button>
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          onReviewVocab(item.id, 'hard');
                          setFlippedIds((prev) => prev.filter((x) => x !== item.id));
                        }}
                        className="py-1.5 px-1 rounded-xl bg-amber-500/20 hover:bg-amber-500/35 border border-amber-400/40 text-amber-200 text-[10px] font-extrabold cursor-pointer leading-tight"
                      >
                        {isVi ? 'Hơi nhớ' : 'Hard'}
                        <span className="block text-[9px] opacity-80">{isVi ? 'Mai ôn' : '+1 day'}</span>
                      </button>
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          onReviewVocab(item.id, 'good');
                          setFlippedIds((prev) => prev.filter((x) => x !== item.id));
                        }}
                        className="py-1.5 px-1 rounded-xl bg-emerald-500/20 hover:bg-emerald-500/35 border border-emerald-400/40 text-emerald-200 text-[10px] font-extrabold cursor-pointer leading-tight"
                      >
                        {isVi ? 'Thuộc lòng' : 'Easy'}
                        <span className="block text-[9px] opacity-80">{isVi ? '3–14 ngày' : '3–14d'}</span>
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Add Custom Word Modal */}
      {showAdd && (
        <div className="fixed inset-0 z-50 bg-[#050814]/80 backdrop-blur-sm flex items-center justify-center p-4">
          <form
            onSubmit={handleCreate}
            className="w-full max-w-md rounded-[26px] bg-[#111A33] border border-slate-700/80 p-6 space-y-4 text-white shadow-2xl"
          >
            <div className="flex items-center justify-between">
              <h2 className="font-display text-xl font-extrabold">Thêm từ mới vào Sổ tay</h2>
              <button type="button" onClick={() => setShowAdd(false)} className="cursor-pointer">
                <X className="w-5 h-5" />
              </button>
            </div>
            <input
              required
              value={newWord}
              onChange={(e) => setNewWord(e.target.value)}
              placeholder="Từ tiếng Anh (vd: cucumber)"
              className="w-full px-3.5 py-2.5 rounded-xl bg-white text-indigo-950 font-bold text-sm"
            />
            <input
              required
              value={newMeaning}
              onChange={(e) => setNewMeaning(e.target.value)}
              placeholder="Nghĩa tiếng Việt (vd: quả dưa chuột)"
              className="w-full px-3.5 py-2.5 rounded-xl bg-white text-indigo-950 font-bold text-sm"
            />
            <input
              value={newExample}
              onChange={(e) => setNewExample(e.target.value)}
              placeholder="Câu ví dụ (không bắt buộc)"
              className="w-full px-3.5 py-2.5 rounded-xl bg-white text-indigo-950 font-bold text-sm"
            />
            <button type="submit" className="w-full btn-3d btn-3d-gold py-2.5 rounded-xl font-display font-extrabold cursor-pointer">
              Lưu vào Sổ tay
            </button>
          </form>
        </div>
      )}
    </main>
  );
};
