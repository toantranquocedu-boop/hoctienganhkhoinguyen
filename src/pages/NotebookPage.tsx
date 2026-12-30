import React, { useMemo, useState } from 'react';
import { Bookmark, CheckCircle2, Plus, RotateCw, Volume2, X } from 'lucide-react';
import type { AppState, VocabItem, VocabTopic } from '../types';
import { FLYERS_VOCAB, VOCAB_TOPICS } from '../data/vocabulary';
import { sfx, speakWord } from '../utils/audio';

interface NotebookPageProps {
  state: AppState;
  onToggleSaved: (id: string) => void;
  onToggleMastered: (id: string) => void;
  onAddCustomWord: (item: VocabItem) => void;
}

export const NotebookPage: React.FC<NotebookPageProps> = ({
  state,
  onToggleSaved,
  onToggleMastered,
  onAddCustomWord,
}) => {
  const isVi = state.profile.language === 'vi';
  const [filter, setFilter] = useState<'all' | 'saved' | 'mastered' | VocabTopic>('saved');
  const [flippedIds, setFlippedIds] = useState<string[]>([]);
  const [showAdd, setShowAdd] = useState(false);

  // Add custom word form
  const [newWord, setNewWord] = useState('');
  const [newMeaning, setNewMeaning] = useState('');
  const [newExample, setNewExample] = useState('');

  const allVocab = useMemo(() => [...state.customVocab, ...FLYERS_VOCAB], [state.customVocab]);

  const filtered = allVocab.filter((w) => {
    if (filter === 'all') return true;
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
    <main className="max-w-6xl mx-auto px-4 pt-4 pb-44 space-y-6">
      <div className="glass-panel rounded-[28px] p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="font-display text-2xl sm:text-4xl font-extrabold text-white">
            {isVi ? 'Sổ Tay Từ Vựng A2 Flyers' : 'Flyers Flashcard Notebook'}
          </h1>
          <p className="text-sm text-purple-100/85 mt-1">
            {isVi
              ? `Đã thuộc ${state.masteredVocabIds.length}/${allVocab.length} từ • Đang lưu ôn: ${state.savedVocabIds.length} từ`
              : `Mastered ${state.masteredVocabIds.length}/${allVocab.length} words • Saved: ${state.savedVocabIds.length}`}
          </p>
        </div>

        <button
          type="button"
          onClick={() => setShowAdd(true)}
          className="btn-3d btn-3d-gold px-5 py-2.5 rounded-full font-display font-extrabold text-sm flex items-center justify-center gap-1.5 cursor-pointer shrink-0"
        >
          <Plus className="w-4 h-4 stroke-[3]" />
          {isVi ? 'Thêm từ mới' : 'Add Word'}
        </button>
      </div>

      <div className="flex flex-wrap gap-2">
        {[
          { id: 'saved', label: `${isVi ? 'Cần ôn' : 'Saved'} (${state.savedVocabIds.length})` },
          { id: 'mastered', label: `${isVi ? 'Đã thuộc' : 'Mastered'} (${state.masteredVocabIds.length})` },
          { id: 'all', label: `${isVi ? 'Tất cả' : 'All'} (${allVocab.length})` },
        ].map((f) => (
          <button
            key={f.id}
            type="button"
            onClick={() => setFilter(f.id as typeof filter)}
            className={`px-3.5 py-1.5 rounded-xl text-xs font-extrabold cursor-pointer transition-colors ${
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
          {isVi ? 'Chưa có từ nào ở mục này. Bấm chọn “Tất cả” để khám phá 150+ từ Flyers nhé!' : 'No words here yet. Switch to All to explore 150+ Flyers words!'}
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {filtered.map((item) => {
            const flipped = flippedIds.includes(item.id);
            const saved = state.savedVocabIds.includes(item.id);
            const mastered = state.masteredVocabIds.includes(item.id);

            return (
              <div key={item.id} className="perspective-1000 h-52">
                <div
                  className={`relative w-full h-full preserve-3d cursor-pointer ${
                    flipped ? 'rotate-y-180' : ''
                  }`}
                  onClick={() => toggleFlip(item.id)}
                >
                  {/* Front */}
                  <div className="absolute inset-0 backface-hidden rounded-3xl bg-[#FFFDF8] text-[#1E1B4B] p-4 shadow-xl border-2 border-amber-200 flex flex-col justify-between">
                    <div className="flex items-center justify-between gap-2">
                      <span className="px-2 py-0.5 rounded-full bg-indigo-100 text-indigo-800 text-[10px] font-black uppercase">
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
                          title="Lưu vào mục Cần ôn"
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
                  <div className="absolute inset-0 backface-hidden rotate-y-180 rounded-3xl bg-[#131C36] text-white p-4 shadow-xl border border-sky-400/50 flex flex-col justify-between">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-black text-sky-300">{item.word}</span>
                      <span className="text-[11px] font-bold text-slate-400">{item.ipa}</span>
                    </div>
                    <div className="text-center space-y-2">
                      <p className="font-display text-2xl font-extrabold text-amber-300">
                        {item.meaningVi}
                      </p>
                      <p className="text-xs font-semibold text-slate-200 leading-relaxed">
                        “{item.example}”
                      </p>
                      <p className="text-[11px] text-sky-300/90">{item.exampleVi}</p>
                    </div>
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        speakWord(item.example, state.profile.audioRate);
                      }}
                      className="mx-auto px-3 py-1.5 rounded-xl bg-white/10 hover:bg-white/18 text-[11px] font-extrabold flex items-center gap-1.5 cursor-pointer transition-colors"
                    >
                      <Volume2 className="w-3.5 h-3.5 text-sky-300" /> Nghe câu ví dụ (en-GB)
                    </button>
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
