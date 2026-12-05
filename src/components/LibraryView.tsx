import React, { useMemo, useState } from 'react';
import { Check, Plus, Search, Star, Volume2 } from 'lucide-react';
import { CHAPTER_GROUPS, HANGUL_INDEX_LETTERS } from '../data/seoulKorean';
import { UserState, WordItem } from '../types';
import { wordKey } from '../utils/srs';

interface LibraryViewProps {
  state: UserState;
  allWords: WordItem[];
  source: string;
  onChangeSource: (src: string) => void;
  onSpeak: (text: string) => void;
  onToggleFav: (key: string) => void;
  onToggleKnown: (key: string) => void;
  onOpenAddWord: () => void;
}

export const LibraryView: React.FC<LibraryViewProps> = ({
  state,
  allWords,
  source,
  onChangeSource,
  onSpeak,
  onToggleFav,
  onToggleKnown,
  onOpenAddWord,
}) => {
  const [query, setQuery] = useState('');
  const [limit, setLimit] = useState(60);

  const sourceOptions = useMemo(() => {
    return [
      { id: 'all', label: `Barcha so‘zlar (${allWords.length} ta)`, group: 'Umumiy' },
      { id: 'fav', label: 'Sevimlilar', group: 'Umumiy' },
      { id: 'mine', label: 'O‘z so‘zlarim', group: 'Umumiy' },
      { id: 'known', label: 'O‘rganilganlar', group: 'Umumiy' },
      { id: 'todo', label: 'Hali o‘rganilmagan', group: 'Umumiy' },
      ...CHAPTER_GROUPS.map((g) => ({
        id: g.id,
        label: `${g.chapterNum}-bo‘lim · ${g.krTitle} — ${g.name} (${g.pageRange})`,
        group: 'Mavzu bo‘yicha bo‘limlar',
      })),
      ...HANGUL_INDEX_LETTERS.map((ltr) => ({
        id: `letter:${ltr}`,
        label: `${ltr} harfi bilan boshlanadiganlar`,
        group: 'Alifbo (어휘 색인)',
      })),
    ];
  }, [allWords.length]);

  const filteredWords = useMemo(() => {
    let list = allWords;
    if (source === 'fav') list = list.filter((w) => !!state.fav[wordKey(w)]);
    else if (source === 'mine') list = list.filter((w) => !!w.custom);
    else if (source === 'known') list = list.filter((w) => !!state.known[wordKey(w)]);
    else if (source === 'todo') list = list.filter((w) => !state.known[wordKey(w)]);
    else if (source === 'book1a') list = list.filter((w) => w.g.startsWith('1a-'));
    else if (source.startsWith('letter:')) {
      const ltr = source.slice('letter:'.length);
      list = list.filter((w) => w.letter === ltr);
    } else if (source !== 'all') {
      list = list.filter((w) => w.g === source);
    }

    const q = query.trim().toLowerCase();
    if (q) {
      list = list.filter(
        (w) =>
          w.kr.toLowerCase().includes(q) ||
          w.rom.toLowerCase().includes(q) ||
          w.uz.toLowerCase().includes(q) ||
          (w.en && w.en.toLowerCase().includes(q)) ||
          (w.page && w.page.toLowerCase().includes(q))
      );
    }
    return list;
  }, [allWords, source, query, state.fav, state.known]);

  const visible = filteredWords.slice(0, limit);

  const labelForGroup = (w: WordItem) => {
    if (w.g === 'mine') return "O'zimniki";
    const found = CHAPTER_GROUPS.find((c) => c.id === w.g);
    const ch = found ? `${found.chapterNum}-bo‘lim` : w.g;
    return w.page ? `${ch} · ${w.page}-bet` : ch;
  };

  return (
    <div className="space-y-5">
      <div className="flex items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-extrabold tracking-tight">So‘zlar lug‘ati</h1>
          <p className="text-sm text-[var(--mute)] tabular-nums">
            {filteredWords.length} ta so‘z va ibora · sahifalar ketma-ketligida
          </p>
        </div>
        <button
          type="button"
          onClick={onOpenAddWord}
          className="min-h-[44px] px-4 py-2 rounded-xl bg-[var(--acc)] text-white text-sm font-semibold inline-flex items-center gap-2 hover:bg-[var(--acc-hover)] transition-colors whitespace-nowrap shrink-0"
        >
          <Plus className="w-4 h-4" />
          So‘z qo‘shish
        </button>
      </div>

      {/* Quick Filters */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
        {[
          { id: 'all', label: 'Barcha so‘zlar', count: allWords.length },
          { id: 'fav', label: 'Sevimlilar', count: allWords.filter((w) => !!state.fav[wordKey(w)]).length },
          { id: 'known', label: 'Bilaman', count: allWords.filter((w) => !!state.known[wordKey(w)]).length },
          { id: 'mine', label: 'O‘z so‘zlarim', count: allWords.filter((w) => !!w.custom).length },
        ].map((item) => (
          <button
            key={item.id}
            type="button"
            onClick={() => {
              onChangeSource(item.id);
              setLimit(60);
            }}
            className={`text-left rounded-xl border p-3.5 transition-colors ${
              source === item.id || (item.id === 'all' && source === 'book1a')
                ? 'border-[var(--acc)] bg-[var(--acc-soft)] text-[var(--acc-text)]'
                : 'border-[var(--line)] bg-[var(--surface)] hover:border-[var(--acc)]'
            }`}
          >
            <div className="text-xs font-medium text-[var(--mute)]">{item.label}</div>
            <div className="text-xl font-extrabold tabular-nums mt-0.5">{item.count}</div>
          </button>
        ))}
      </div>

      {/* Topic Tabs Row */}
      <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-1">
        <button
          type="button"
          onClick={() => {
            onChangeSource('all');
            setLimit(60);
          }}
          className={`min-h-[38px] px-3 rounded-lg text-xs font-semibold whitespace-nowrap shrink-0 border transition-colors ${
            source === 'all' || source === 'book1a'
              ? 'bg-[var(--acc)] text-white border-transparent'
              : 'bg-[var(--surface)] text-[var(--mute)] border-[var(--line)] hover:text-[var(--text)]'
          }`}
        >
          Hammasi
        </button>
        {CHAPTER_GROUPS.map((g) => {
          const active = source === g.id;
          return (
            <button
              key={g.id}
              type="button"
              onClick={() => {
                onChangeSource(g.id);
                setLimit(60);
              }}
              className={`min-h-[38px] px-3 rounded-lg text-xs font-bold whitespace-nowrap shrink-0 border transition-colors ${
                active
                  ? 'bg-[var(--acc)] text-white border-transparent'
                  : 'bg-[var(--surface)] text-[var(--text)] border-[var(--line)] hover:border-[var(--acc)]'
              }`}
            >
              {g.chapterNum}-bo‘lim
            </button>
          );
        })}
      </div>

      {/* Search + Chapter Select */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-3">
        <div className="md:col-span-7 relative">
          <Search className="w-4 h-4 text-[var(--mute)] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type="search"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setLimit(60);
            }}
            placeholder="Qidirish: koreyscha, o‘zbekcha, inglizcha yoki sahifa (146)..."
            className="w-full min-h-[46px] pl-10 pr-4 rounded-xl border border-[var(--line)] bg-[var(--surface)] text-sm outline-none focus:border-[var(--acc)]"
          />
        </div>
        <div className="md:col-span-5">
          <select
            value={source === 'book1a' ? 'all' : source}
            onChange={(e) => {
              onChangeSource(e.target.value);
              setLimit(60);
            }}
            aria-label="Bo‘limni tanlang"
            className="w-full min-h-[46px] px-3.5 rounded-xl border border-[var(--line)] bg-[var(--surface)] text-sm font-medium outline-none focus:border-[var(--acc)]"
          >
            {['Umumiy', 'Mavzu bo‘yicha bo‘limlar', 'Alifbo (어휘 색인)'].map((grp) => (
              <optgroup key={grp} label={grp}>
                {sourceOptions
                  .filter((o) => o.group === grp)
                  .map((o) => (
                    <option key={o.id} value={o.id}>
                      {o.label}
                    </option>
                  ))}
              </optgroup>
            ))}
          </select>
        </div>
      </div>

      {/* Word List */}
      {visible.length === 0 ? (
        <div className="rounded-2xl border border-[var(--line)] bg-[var(--surface)] p-10 text-center text-[var(--mute)]">
          Mos keladigan so‘z topilmadi.
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {visible.map((w, idx) => {
            const key = wordKey(w);
            const fav = !!state.fav[key];
            const known = !!state.known[key];
            return (
              <div
                key={`${w.g}-${key}`}
                className="rounded-2xl border border-[var(--line)] bg-[var(--surface)] p-4 flex items-start justify-between gap-3"
              >
                <div className="min-w-0 flex-1">
                  <div className="flex items-baseline gap-2 flex-wrap">
                    <span className="text-xs font-bold text-[var(--mute)] tabular-nums">
                      #{idx + 1}
                    </span>
                    <span className="font-kr text-xl font-bold text-[var(--text)]">{w.kr}</span>
                    {state.set.showRom && (
                      <span className="text-xs text-[var(--acc-text)] font-medium">[{w.rom}]</span>
                    )}
                  </div>
                  <div className="text-sm font-semibold mt-1">{w.uz}</div>
                  {w.ex && (
                    <div className="mt-2 text-xs text-[var(--mute)] space-y-0.5">
                      <div className="font-kr text-[var(--text)]/85">{w.ex}</div>
                      {w.exUz && <div>{w.exUz}</div>}
                    </div>
                  )}
                  <div className="mt-2 text-xs text-[var(--mute)]">
                    {labelForGroup(w)}
                    {w.en ? ` · ${w.en}` : ''}
                  </div>
                </div>

                <div className="flex items-center gap-1.5 shrink-0">
                  <button
                    type="button"
                    onClick={() => onSpeak(w.kr)}
                    className="w-10 h-10 rounded-full bg-[var(--surface-2)] text-[var(--mute)] hover:text-[var(--acc-text)] flex items-center justify-center transition-colors"
                    aria-label={`${w.kr} talaffuzi`}
                  >
                    <Volume2 className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => onToggleFav(key)}
                    className={`w-10 h-10 rounded-full flex items-center justify-center transition-colors ${
                      fav
                        ? 'bg-amber-500/15 text-amber-500'
                        : 'bg-[var(--surface-2)] text-[var(--mute)] hover:text-amber-500'
                    }`}
                    aria-label="Sevimli"
                  >
                    <Star className={`w-4 h-4 ${fav ? 'fill-current' : ''}`} />
                  </button>
                  <button
                    type="button"
                    onClick={() => onToggleKnown(key)}
                    className={`w-10 h-10 rounded-full flex items-center justify-center transition-colors ${
                      known
                        ? 'bg-[var(--ok)] text-white'
                        : 'bg-[var(--surface-2)] text-[var(--mute)] hover:text-[var(--ok)]'
                    }`}
                    aria-label="Bilaman deb belgilash"
                  >
                    <Check className="w-4 h-4" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {visible.length < filteredWords.length && (
        <div className="flex justify-center">
          <button
            type="button"
            onClick={() => setLimit((prev) => prev + 60)}
            className="min-h-[44px] px-5 py-2.5 rounded-xl bg-[var(--surface)] border border-[var(--line)] text-sm font-semibold hover:border-[var(--acc)] transition-colors"
          >
            Yana ko‘rsatish ({filteredWords.length - visible.length} ta qoldi)
          </button>
        </div>
      )}
    </div>
  );
};
