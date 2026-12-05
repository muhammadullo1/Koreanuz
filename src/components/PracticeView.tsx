import React from 'react';
import {
  AlignLeft,
  ChevronRight,
  Grid2X2,
  Headphones,
  HelpCircle,
  Layers,
  PenLine,
  Repeat,
} from 'lucide-react';
import { CHAPTER_GROUPS, HANGUL_INDEX_LETTERS } from '../data/seoulKorean';
import { PracticeMode, StudyDir, UserState, WordItem } from '../types';
import { getSrsStage, wordKey } from '../utils/srs';

interface PracticeViewProps {
  state: UserState;
  allWords: WordItem[];
  dueWords: WordItem[];
  source: string;
  onChangeSource: (src: string) => void;
  onChangeDir: (dir: StudyDir) => void;
  onStartSession: (mode: PracticeMode, sourceOverride?: string) => void;
}

export const PracticeView: React.FC<PracticeViewProps> = ({
  state,
  allWords,
  dueWords,
  source,
  onChangeSource,
  onChangeDir,
  onStartSession,
}) => {
  const stageCounts = [0, 0, 0, 0, 0];
  allWords.forEach((w) => {
    const k = wordKey(w);
    const st = getSrsStage(state.srs[k], !!state.known[k]);
    stageCounts[st - 1] += 1;
  });

  const stageLabels: { stage: number; title: string; desc: string }[] = [
    { stage: 1, title: 'Yangi', desc: 'Hali boshlanmagan' },
    { stage: 2, title: 'O‘rganilmoqda', desc: 'Ilk tanishuv' },
    { stage: 3, title: 'Tanish', desc: '1–2 kun oralig‘ida' },
    { stage: 4, title: 'Mustahkam', desc: '3–10 kun oralig‘ida' },
    { stage: 5, title: 'Mukammal', desc: 'Uzoq muddatli xotira' },
  ];

  const modes: { id: PracticeMode; title: string; desc: string; icon: React.ReactNode }[] = [
    {
      id: 'cards',
      title: 'Kartalar',
      desc: 'Ag‘daring, so‘ng "Bilaman" yoki "Bilmayman"',
      icon: <Layers className="w-5 h-5" />,
    },
    {
      id: 'quiz',
      title: 'Test',
      desc: '4 ta variantdan to‘g‘ri tarjimani tanlang',
      icon: <HelpCircle className="w-5 h-5" />,
    },
    {
      id: 'type',
      title: 'Yozish',
      desc: 'Tarjimani yoki koreyschasini o‘zingiz yozing',
      icon: <PenLine className="w-5 h-5" />,
    },
    {
      id: 'fill',
      title: 'Bo‘sh joyni to‘ldiring',
      desc: 'Misol gapdagi tushib qolgan so‘zni toping',
      icon: <AlignLeft className="w-5 h-5" />,
    },
    {
      id: 'listen',
      title: 'Eshitib yozing',
      desc: 'Koreyscha talaffuzni eshitib so‘zni yozing',
      icon: <Headphones className="w-5 h-5" />,
    },
    {
      id: 'match',
      title: 'Juftlash',
      desc: 'Koreyscha so‘z va o‘zbekcha ma’nosini juftlang',
      icon: <Grid2X2 className="w-5 h-5" />,
    },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-extrabold tracking-tight">Mashq qilish</h1>
        <p className="text-sm text-[var(--mute)]">
          Seoul Korean 1A dagi 446 ta so‘zni 6 xil usulda mustahkamlang
        </p>
      </div>

      {/* Due SRS banner */}
      <button
        type="button"
        onClick={() => onStartSession('cards', 'due')}
        className={`w-full text-left rounded-2xl border p-4 flex items-center justify-between gap-4 transition-colors ${
          dueWords.length > 0
            ? 'border-[var(--acc)] bg-[var(--acc-soft)]'
            : 'border-[var(--line)] bg-[var(--surface)] hover:border-[var(--acc)]'
        }`}
      >
        <div className="flex items-center gap-3.5">
          <div className="w-12 h-12 rounded-xl bg-[var(--acc)] text-white flex items-center justify-center shrink-0">
            <Repeat className="w-5 h-5" />
          </div>
          <div>
            <div className="font-bold text-base">Takrorlash (Aqlli tizim)</div>
            <div className="text-sm text-[var(--mute)] tabular-nums">
              {dueWords.length > 0
                ? `${dueWords.length} ta so‘z takrorlashni kutmoqda`
                : 'Hozircha navbatdagi takrorlash yo‘q'}
            </div>
          </div>
        </div>
        <ChevronRight className="w-5 h-5 text-[var(--mute)] shrink-0" />
      </button>

      {/* Source & Direction controls */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="rounded-2xl border border-[var(--line)] bg-[var(--surface)] p-4 space-y-2">
          <label htmlFor="practice-src" className="block text-xs font-semibold text-[var(--mute)]">
            Qaysi bo‘limdan mashq qilamiz?
          </label>
          <select
            id="practice-src"
            value={source}
            onChange={(e) => onChangeSource(e.target.value)}
            className="w-full min-h-[46px] px-3.5 rounded-xl border border-[var(--line)] bg-[var(--surface-2)] text-sm font-semibold outline-none focus:border-[var(--acc)]"
          >
            <optgroup label="Umumiy">
              <option value="all">Barcha so‘zlar ({allWords.length} ta)</option>
              <option value="todo">Hali o‘rganilmaganlar</option>
              <option value="fav">Sevimlilar</option>
              <option value="mine">O‘z so‘zlarim</option>
            </optgroup>
            <optgroup label="Mavzu bo‘yicha bo‘limlar">
              {CHAPTER_GROUPS.map((g) => (
                <option key={g.id} value={g.id}>
                  {g.chapterNum}-bo‘lim · {g.krTitle} — {g.name} ({g.pageRange})
                </option>
              ))}
            </optgroup>
            <optgroup label="Alifbo harflari bo‘yicha">
              {HANGUL_INDEX_LETTERS.map((ltr) => (
                <option key={ltr} value={`letter:${ltr}`}>
                  {ltr} harfi bilan boshlanadiganlar
                </option>
              ))}
            </optgroup>
          </select>
        </div>

        <div className="rounded-2xl border border-[var(--line)] bg-[var(--surface)] p-4 space-y-2">
          <div className="text-xs font-semibold text-[var(--mute)]">Tarjima yo‘nalishi</div>
          <div className="grid grid-cols-2 gap-1.5 p-1 rounded-xl bg-[var(--surface-2)]">
            <button
              type="button"
              onClick={() => onChangeDir('kr-uz')}
              className={`min-h-[40px] px-3 rounded-lg text-sm font-semibold transition-colors whitespace-nowrap ${
                state.set.dir === 'kr-uz'
                  ? 'bg-[var(--surface)] text-[var(--text)] shadow-xs'
                  : 'text-[var(--mute)]'
              }`}
            >
              Koreyscha → O‘zbekcha
            </button>
            <button
              type="button"
              onClick={() => onChangeDir('uz-kr')}
              className={`min-h-[40px] px-3 rounded-lg text-sm font-semibold transition-colors whitespace-nowrap ${
                state.set.dir === 'uz-kr'
                  ? 'bg-[var(--surface)] text-[var(--text)] shadow-xs'
                  : 'text-[var(--mute)]'
              }`}
            >
              O‘zbekcha → Koreyscha
            </button>
          </div>
        </div>
      </div>

      {/* 6 Practice Modes Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
        {modes.map((m) => (
          <button
            key={m.id}
            type="button"
            onClick={() => onStartSession(m.id)}
            className="text-left rounded-2xl border border-[var(--line)] bg-[var(--surface)] p-4 hover:border-[var(--acc)] transition-colors flex items-center gap-3.5"
          >
            <div className="w-12 h-12 rounded-xl bg-[var(--acc-soft)] text-[var(--acc-text)] flex items-center justify-center shrink-0">
              {m.icon}
            </div>
            <div className="flex-1 min-w-0">
              <div className="font-bold text-base">{m.title}</div>
              <div className="text-xs text-[var(--mute)] mt-0.5">{m.desc}</div>
            </div>
            <ChevronRight className="w-5 h-5 text-[var(--mute)] shrink-0" />
          </button>
        ))}
      </div>

      {/* Memory Stages */}
      <div>
        <h2 className="text-lg font-bold tracking-tight mb-3">Xotira bosqichlari</h2>
        <div className="grid grid-cols-2 sm:grid-cols-5 gap-2.5">
          {stageLabels.map((st, idx) => (
            <button
              key={st.stage}
              type="button"
              onClick={() => onStartSession('cards', `stg${st.stage}`)}
              className="text-left rounded-2xl border border-[var(--line)] bg-[var(--surface)] p-3.5 hover:border-[var(--acc)] transition-colors"
            >
              <div className="text-xs text-[var(--mute)]">{st.title}</div>
              <div className="text-2xl font-extrabold tabular-nums mt-1">{stageCounts[idx]}</div>
              <div className="text-[11px] text-[var(--mute)] mt-0.5 truncate">{st.desc}</div>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};
