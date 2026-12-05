import React, { useEffect, useState } from 'react';
import { Check, RotateCcw, Volume2, X } from 'lucide-react';
import { PracticeMode, StudyDir, WordItem } from '../types';
import { isAnswerAccepted, pct, shuffleArray, wordKey } from '../utils/srs';

interface PracticeSessionProps {
  mode: PracticeMode;
  queue: WordItem[];
  pool: WordItem[];
  dir: StudyDir;
  showRom: boolean;
  onSpeak: (text: string) => void;
  onAnswer: (word: WordItem, ok: boolean) => void;
  onRestart: () => void;
  onClose: () => void;
}

export const PracticeSession: React.FC<PracticeSessionProps> = ({
  mode,
  queue,
  pool,
  dir,
  showRom,
  onSpeak,
  onAnswer,
  onRestart,
  onClose,
}) => {
  const [idx, setIdx] = useState(0);
  const [okCount, setOkCount] = useState(0);
  const [wrongWords, setWrongWords] = useState<WordItem[]>([]);
  const [done, setDone] = useState(false);

  // Flashcards
  const [flipped, setFlipped] = useState(false);

  // Quiz
  const [opts, setOpts] = useState<WordItem[]>([]);
  const [picked, setPicked] = useState<number | null>(null);

  // Type / Fill / Listen
  const [input, setInput] = useState('');
  const [checked, setChecked] = useState<{ ok: boolean; shown?: boolean } | null>(null);

  // Match
  const [mtRound, setMtRound] = useState(0);
  const [mtLeft, setMtLeft] = useState<WordItem[]>([]);
  const [mtRight, setMtRight] = useState<WordItem[]>([]);
  const [mtSel, setMtSel] = useState<{ side: 'L' | 'R'; kr: string } | null>(null);
  const [mtGot, setMtGot] = useState<Set<string>>(new Set());
  const [mtFlash, setMtFlash] = useState<string | null>(null);

  const currentWord = queue[idx];

  // Prepare question state when idx / mode / mtRound updates
  useEffect(() => {
    if (done) return;
    setFlipped(false);
    setPicked(null);
    setInput('');
    setChecked(null);

    if (mode === 'match') {
      const roundSlice = queue.slice(mtRound * 5, mtRound * 5 + 5);
      setMtLeft(shuffleArray(roundSlice));
      setMtRight(shuffleArray(roundSlice));
      setMtGot(new Set());
      setMtSel(null);
      return;
    }

    if (!currentWord) return;

    if (mode === 'listen') {
      onSpeak(currentWord.kr);
    }

    if (mode === 'quiz') {
      const labelOf = (w: WordItem) => (dir === 'kr-uz' ? w.uz : w.kr);
      const seen = new Set([labelOf(currentWord)]);
      const distractors: WordItem[] = [];
      for (const candidate of shuffleArray(pool.filter((x) => wordKey(x) !== wordKey(currentWord)))) {
        const lbl = labelOf(candidate);
        if (!seen.has(lbl)) {
          seen.add(lbl);
          distractors.push(candidate);
        }
        if (distractors.length === 3) break;
      }
      setOpts(shuffleArray([currentWord, ...distractors]));
    }
  }, [idx, mode, mtRound, done]);

  // Keyboard shortcuts for flashcards
  useEffect(() => {
    if (mode !== 'cards' || done) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      else if (e.key === ' ') {
        e.preventDefault();
        setFlipped((f) => !f);
      } else if (e.key === 'ArrowRight' && currentWord) {
        recordAndNext(currentWord, true);
      } else if (e.key === 'ArrowLeft' && currentWord) {
        recordAndNext(currentWord, false);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [mode, done, idx, currentWord]);

  const recordAndNext = (word: WordItem, ok: boolean) => {
    onAnswer(word, ok);
    if (ok) setOkCount((c) => c + 1);
    else setWrongWords((prev) => (prev.some((w) => wordKey(w) === wordKey(word)) ? prev : [...prev, word]));

    if (idx + 1 >= queue.length) setDone(true);
    else setIdx((i) => i + 1);
  };

  const blankSentence = (w: WordItem): string => {
    if (!w.ex) return '_____';
    if (w.ex.includes(w.kr)) return w.ex.replace(w.kr, '_____');
    const stem = w.kr.replace(/다$/, '');
    if (stem.length >= 1 && w.ex.includes(stem)) {
      return w.ex.replace(new RegExp(`${stem}[^\\s.,!?]*`), '_____');
    }
    return `${w.ex} (_____)`;
  };

  const handleMatchTap = (side: 'L' | 'R', key: string) => {
    if (mtGot.has(key)) return;
    if (!mtSel || mtSel.side === side) {
      setMtSel({ side, kr: key });
      if (side === 'L') {
        const w = mtLeft.find((x) => wordKey(x) === key);
        if (w) onSpeak(w.kr);
      }
      return;
    }
    const prevKey = mtSel.kr;
    setMtSel(null);
    if (prevKey === key) {
      const next = new Set(mtGot);
      next.add(key);
      setMtGot(next);
      const word = mtLeft.find((w) => wordKey(w) === key);
      if (word) {
        onAnswer(word, true);
        setOkCount((c) => c + 1);
      }
      if (next.size === mtLeft.length) {
        setTimeout(() => {
          if ((mtRound + 1) * 5 >= queue.length) setDone(true);
          else setMtRound((r) => r + 1);
        }, 400);
      }
    } else {
      setMtFlash(key);
      setTimeout(() => setMtFlash(null), 450);
    }
  };

  if (done) {
    const scorePct = pct(okCount, queue.length);
    return (
      <div className="max-w-xl mx-auto py-8 px-4 space-y-6">
        <div className="rounded-3xl border border-[var(--line)] bg-[var(--surface)] p-8 text-center space-y-3">
          <div className="text-sm font-semibold text-[var(--mute)]">Natija</div>
          <div className="text-5xl font-extrabold tabular-nums">
            {okCount}
            <span className="text-2xl text-[var(--mute)]">/{queue.length}</span>
          </div>
          <p className="text-sm text-[var(--mute)]">
            {scorePct >= 80
              ? 'Ajoyib natija! Koreyscha so‘zlarni yaxshi o‘zlashtiryapsiz.'
              : scorePct >= 50
              ? 'Yaxshi harakat, takrorlash bilan yanada mustahkamlanadi.'
              : 'Hechqisi yo‘q, har bir urinish xotirani charxlaydi.'}
          </p>
        </div>

        {wrongWords.length > 0 && (
          <div className="space-y-2.5">
            <h2 className="text-base font-bold">Takrorlash kerak bo‘lgan so‘zlar</h2>
            {wrongWords.map((w) => (
              <div
                key={wordKey(w)}
                className="rounded-2xl border border-[var(--line)] bg-[var(--surface)] p-3.5 flex items-center justify-between gap-3"
              >
                <div>
                  <div className="font-kr font-bold text-base">
                    {w.kr} {showRom && <span className="text-xs font-normal text-[var(--acc-text)]">[{w.rom}]</span>}
                  </div>
                  <div className="text-sm text-[var(--mute)]">{w.uz}</div>
                </div>
                <button
                  type="button"
                  onClick={() => onSpeak(w.kr)}
                  className="w-10 h-10 rounded-full bg-[var(--surface-2)] flex items-center justify-center"
                  aria-label="Eshitish"
                >
                  <Volume2 className="w-4 h-4" />
                </button>
              </div>
            ))}
          </div>
        )}

        <div className="grid grid-cols-2 gap-3">
          <button
            type="button"
            onClick={onClose}
            className="min-h-[48px] rounded-xl bg-[var(--surface)] border border-[var(--line)] font-semibold text-sm"
          >
            Chiqish
          </button>
          <button
            type="button"
            onClick={onRestart}
            className="min-h-[48px] rounded-xl bg-[var(--acc)] text-white font-bold text-sm inline-flex items-center justify-center gap-2"
          >
            <RotateCcw className="w-4 h-4" />
            Yana mashq
          </button>
        </div>
      </div>
    );
  }

  const progressCount = mode === 'match' ? mtRound * 5 + mtGot.size : idx + 1;
  const progressPct = Math.round((progressCount / Math.max(1, queue.length)) * 100);

  return (
    <div className="max-w-xl mx-auto py-4 px-4 space-y-6">
      <div className="flex items-center gap-3">
        <button
          type="button"
          onClick={onClose}
          className="w-11 h-11 rounded-xl bg-[var(--surface)] border border-[var(--line)] flex items-center justify-center shrink-0"
          aria-label="Yopish"
        >
          <X className="w-5 h-5" />
        </button>
        <div className="flex-1 h-2.5 rounded-full bg-[var(--surface-2)] overflow-hidden">
          <div
            className="h-full bg-[var(--acc)] rounded-full transition-all duration-300"
            style={{ width: `${progressPct}%` }}
          />
        </div>
        <span className="text-xs font-semibold text-[var(--mute)] tabular-nums">
          {Math.min(progressCount, queue.length)}/{queue.length}
        </span>
      </div>

      {/* FLASHCARDS */}
      {mode === 'cards' && currentWord && (
        <div className="space-y-4">
          <div className="flip-scene h-[300px] sm:h-[320px]">
            <div
              onClick={() => setFlipped((f) => !f)}
              className={`flip-card w-full h-full cursor-pointer ${flipped ? 'is-flipped' : ''}`}
            >
              {/* Front */}
              <div className="flip-face absolute inset-0 rounded-3xl border border-[var(--line)] bg-[var(--surface)] p-6 flex flex-col items-center justify-center text-center">
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    onSpeak(currentWord.kr);
                  }}
                  className="absolute top-4 right-4 w-11 h-11 rounded-full bg-[var(--surface-2)] flex items-center justify-center text-[var(--acc-text)]"
                  aria-label="Talaffuz"
                >
                  <Volume2 className="w-5 h-5" />
                </button>
                <div className={dir === 'kr-uz' ? 'font-kr text-4xl font-extrabold' : 'text-2xl font-extrabold'}>
                  {dir === 'kr-uz' ? currentWord.kr : currentWord.uz}
                </div>
                {dir === 'kr-uz' && showRom && (
                  <div className="text-sm font-medium text-[var(--acc-text)] mt-2">
                    [{currentWord.rom}]
                  </div>
                )}
                <div className="text-xs text-[var(--mute)] mt-6">Ag‘darish uchun bosing</div>
              </div>

              {/* Back */}
              <div className="flip-face flip-face-back absolute inset-0 rounded-3xl border border-[var(--acc)] bg-[var(--surface)] p-6 flex flex-col items-center justify-center text-center">
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    onSpeak(currentWord.kr);
                  }}
                  className="absolute top-4 right-4 w-11 h-11 rounded-full bg-[var(--surface-2)] flex items-center justify-center text-[var(--acc-text)]"
                  aria-label="Talaffuz"
                >
                  <Volume2 className="w-5 h-5" />
                </button>
                <div className={dir === 'kr-uz' ? 'text-2xl font-extrabold' : 'font-kr text-4xl font-extrabold'}>
                  {dir === 'kr-uz' ? currentWord.uz : currentWord.kr}
                </div>
                {dir === 'uz-kr' && showRom && (
                  <div className="text-sm font-medium text-[var(--acc-text)] mt-1">
                    [{currentWord.rom}]
                  </div>
                )}
                {currentWord.ex && (
                  <div className="mt-4 pt-3 border-t border-[var(--line)] text-sm max-w-sm">
                    <div className="font-kr">{currentWord.ex}</div>
                    {currentWord.exUz && (
                      <div className="text-xs text-[var(--mute)] mt-1">{currentWord.exUz}</div>
                    )}
                  </div>
                )}
              </div>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <button
              type="button"
              onClick={() => recordAndNext(currentWord, false)}
              className="min-h-[48px] rounded-xl bg-red-500/12 text-[var(--bad)] font-bold text-sm"
            >
              Bilmayman
            </button>
            <button
              type="button"
              onClick={() => recordAndNext(currentWord, true)}
              className="min-h-[48px] rounded-xl bg-[var(--ok)] text-white font-bold text-sm"
            >
              Bilaman
            </button>
          </div>
          <p className="text-center text-xs text-[var(--mute)] hidden sm:block">
            Klaviatura: Probel — ag‘darish · ← Bilmayman · → Bilaman
          </p>
        </div>
      )}

      {/* QUIZ */}
      {mode === 'quiz' && currentWord && (
        <div className="space-y-4">
          <div className="rounded-3xl border border-[var(--line)] bg-[var(--surface)] p-7 text-center space-y-2">
            <button
              type="button"
              onClick={() => onSpeak(currentWord.kr)}
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--acc-text)]"
            >
              <Volume2 className="w-4 h-4" /> Tinglash
            </button>
            <div className={dir === 'kr-uz' ? 'font-kr text-4xl font-extrabold' : 'text-2xl font-extrabold'}>
              {dir === 'kr-uz' ? currentWord.kr : currentWord.uz}
            </div>
            {dir === 'kr-uz' && showRom && (
              <div className="text-sm text-[var(--mute)]">[{currentWord.rom}]</div>
            )}
          </div>

          <div className="space-y-2.5">
            {opts.map((o, i) => {
              const isCorrect = wordKey(o) === wordKey(currentWord);
              const isPicked = picked === i;
              let cls = 'border-[var(--line)] bg-[var(--surface)] hover:border-[var(--acc)]';
              if (picked !== null) {
                if (isCorrect) cls = 'border-[var(--ok)] bg-emerald-500/10 text-[var(--ok)]';
                else if (isPicked) cls = 'border-[var(--bad)] bg-red-500/10 text-[var(--bad)]';
              }
              return (
                <button
                  key={wordKey(o)}
                  type="button"
                  disabled={picked !== null}
                  onClick={() => {
                    setPicked(i);
                    onAnswer(currentWord, isCorrect);
                    if (isCorrect) setOkCount((c) => c + 1);
                    else setWrongWords((p) => (p.some((w) => wordKey(w) === wordKey(currentWord)) ? p : [...p, currentWord]));
                  }}
                  className={`w-full min-h-[52px] px-4 py-3 rounded-xl border text-left font-semibold text-sm flex items-center justify-between gap-2 transition-colors ${cls}`}
                >
                  <span className={dir === 'uz-kr' ? 'font-kr text-base' : ''}>
                    {dir === 'kr-uz' ? o.uz : o.kr}
                  </span>
                  {picked !== null && isCorrect && (
                    <span className="inline-flex items-center gap-1 text-xs font-bold">
                      <Check className="w-4 h-4" /> To‘g‘ri
                    </span>
                  )}
                  {picked !== null && isPicked && !isCorrect && (
                    <span className="inline-flex items-center gap-1 text-xs font-bold">
                      <X className="w-4 h-4" /> Xato
                    </span>
                  )}
                </button>
              );
            })}
          </div>

          {picked !== null && (
            <button
              type="button"
              onClick={() => {
                if (idx + 1 >= queue.length) setDone(true);
                else setIdx((i) => i + 1);
              }}
              className="w-full min-h-[48px] rounded-xl bg-[var(--acc)] text-white font-bold text-sm"
            >
              Keyingi savol
            </button>
          )}
        </div>
      )}

      {/* TYPE / FILL / LISTEN */}
      {(mode === 'type' || mode === 'fill' || mode === 'listen') && currentWord && (
        <div className="space-y-4">
          <div className="rounded-3xl border border-[var(--line)] bg-[var(--surface)] p-7 text-center space-y-3">
            {mode === 'listen' ? (
              <>
                <div className="text-sm text-[var(--mute)]">Koreyscha so‘zni eshiting va yozing</div>
                <button
                  type="button"
                  onClick={() => onSpeak(currentWord.kr)}
                  className="mx-auto w-16 h-16 rounded-full bg-[var(--acc)] text-white flex items-center justify-center hover:bg-[var(--acc-hover)] transition-colors"
                  aria-label="Qayta tinglash"
                >
                  <Volume2 className="w-7 h-7" />
                </button>
                <div className="text-xs text-[var(--mute)]">Ma’nosi: {currentWord.uz}</div>
              </>
            ) : mode === 'fill' ? (
              <>
                <div className="text-xs text-[var(--mute)]">Bo‘sh joyga mos koreyscha so‘zni yozing</div>
                <div className="font-kr text-xl font-bold leading-relaxed">
                  {blankSentence(currentWord)}
                </div>
                {currentWord.exUz && (
                  <div className="text-xs text-[var(--mute)]">{currentWord.exUz}</div>
                )}
              </>
            ) : (
              <>
                <div className={dir === 'kr-uz' ? 'font-kr text-4xl font-extrabold' : 'text-2xl font-extrabold'}>
                  {dir === 'kr-uz' ? currentWord.kr : currentWord.uz}
                </div>
                {dir === 'kr-uz' && showRom && (
                  <div className="text-sm text-[var(--acc-text)]">[{currentWord.rom}]</div>
                )}
              </>
            )}
          </div>

          <form
            onSubmit={(e) => {
              e.preventDefault();
              if (checked) return;
              const ok = isAnswerAccepted(currentWord, input, dir, mode);
              setChecked({ ok });
              onAnswer(currentWord, ok);
              if (ok) setOkCount((c) => c + 1);
              else setWrongWords((p) => (p.some((w) => wordKey(w) === wordKey(currentWord)) ? p : [...p, currentWord]));
            }}
            className="space-y-3"
          >
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              disabled={!!checked}
              placeholder={
                mode === 'type' && dir === 'kr-uz'
                  ? 'O‘zbekcha tarjimasini yozing...'
                  : 'Koreyscha (Hangul) yoki o‘qilishini yozing...'
              }
              className="w-full min-h-[50px] px-4 rounded-xl border border-[var(--line)] bg-[var(--surface)] font-kr text-base outline-none focus:border-[var(--acc)]"
            />

            {!checked ? (
              <div className="grid grid-cols-2 gap-3">
                <button
                  type="button"
                  onClick={() => {
                    setChecked({ ok: false, shown: true });
                    onAnswer(currentWord, false);
                    setWrongWords((p) => (p.some((w) => wordKey(w) === wordKey(currentWord)) ? p : [...p, currentWord]));
                  }}
                  className="min-h-[46px] rounded-xl bg-[var(--surface-2)] font-semibold text-sm"
                >
                  Bilmayman
                </button>
                <button
                  type="submit"
                  className="min-h-[46px] rounded-xl bg-[var(--acc)] text-white font-bold text-sm"
                >
                  Tekshirish
                </button>
              </div>
            ) : (
              <div className="space-y-3">
                <div
                  className={`rounded-xl border p-4 text-sm ${
                    checked.ok
                      ? 'border-[var(--ok)] bg-emerald-500/10 text-[var(--ok)]'
                      : 'border-[var(--bad)] bg-red-500/10 text-[var(--bad)]'
                  }`}
                >
                  <div className="font-bold flex items-center gap-1.5">
                    {checked.ok ? <Check className="w-4 h-4" /> : <X className="w-4 h-4" />}
                    {checked.ok ? 'To‘g‘ri!' : 'To‘g‘ri javob:'}
                  </div>
                  <div className="mt-1 text-[var(--text)]">
                    <span className="font-kr font-bold text-base">{currentWord.kr}</span> [{currentWord.rom}] —{' '}
                    <strong>{currentWord.uz}</strong>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    if (idx + 1 >= queue.length) setDone(true);
                    else setIdx((i) => i + 1);
                  }}
                  className="w-full min-h-[48px] rounded-xl bg-[var(--acc)] text-white font-bold text-sm"
                >
                  Keyingi
                </button>
              </div>
            )}
          </form>
        </div>
      )}

      {/* MATCH */}
      {mode === 'match' && (
        <div className="space-y-4">
          <p className="text-center text-sm text-[var(--mute)]">
            Chap va o‘ng ustundan bittadan tanlab juftlang
          </p>
          <div className="grid grid-cols-2 gap-3">
            <div className="space-y-2.5">
              {mtLeft.map((w) => {
                const k = wordKey(w);
                const got = mtGot.has(k);
                const sel = mtSel?.side === 'L' && mtSel.kr === k;
                return (
                  <button
                    key={`L-${k}`}
                    type="button"
                    disabled={got}
                    onClick={() => handleMatchTap('L', k)}
                    className={`w-full min-h-[58px] p-3 rounded-xl border text-center font-kr font-bold text-base transition-colors ${
                      got
                        ? 'opacity-35 bg-[var(--surface-2)] border-[var(--line)]'
                        : sel
                        ? 'border-[var(--acc)] bg-[var(--acc-soft)] text-[var(--acc-text)]'
                        : 'border-[var(--line)] bg-[var(--surface)] hover:border-[var(--acc)]'
                    }`}
                  >
                    {w.kr}
                  </button>
                );
              })}
            </div>
            <div className="space-y-2.5">
              {mtRight.map((w) => {
                const k = wordKey(w);
                const got = mtGot.has(k);
                const sel = mtSel?.side === 'R' && mtSel.kr === k;
                const flash = mtFlash === k;
                return (
                  <button
                    key={`R-${k}`}
                    type="button"
                    disabled={got}
                    onClick={() => handleMatchTap('R', k)}
                    className={`w-full min-h-[58px] p-3 rounded-xl border text-center text-sm font-semibold transition-colors ${
                      got
                        ? 'opacity-35 bg-[var(--surface-2)] border-[var(--line)]'
                        : flash
                        ? 'border-[var(--bad)] bg-red-500/10 text-[var(--bad)]'
                        : sel
                        ? 'border-[var(--acc)] bg-[var(--acc-soft)] text-[var(--acc-text)]'
                        : 'border-[var(--line)] bg-[var(--surface)] hover:border-[var(--acc)]'
                    }`}
                  >
                    {w.uz}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
