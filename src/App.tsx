import React, { useCallback, useEffect, useMemo, useState } from 'react';
import { BookOpen, Home, User, X, Zap } from 'lucide-react';
import { SEOUL_WORDS } from './data/seoulKorean';
import {
  PracticeMode,
  StudyDir,
  TabId,
  UserState,
  WordItem,
} from './types';
import { speakKorean } from './utils/speech';
import {
  applyThemeToDom,
  computeSrsUpdate,
  dayStr,
  getSrsStage,
  loadUserState,
  saveUserState,
  shuffleArray,
  wordKey,
  yesterdayStr,
} from './utils/srs';
import { HomeView } from './components/HomeView';
import { LibraryView } from './components/LibraryView';
import { PracticeView } from './components/PracticeView';
import { PracticeSession } from './components/PracticeSession';
import { ProfileView } from './components/ProfileView';
import { OfflineIndicator, PWAInstallButton } from './components/PWAInstallButton';

export default function App() {
  const [state, setState] = useState<UserState>(() => loadUserState());
  const [tab, setTab] = useState<TabId>('home');
  const [libSource, setLibSource] = useState('all');
  const [practiceSource, setPracticeSource] = useState('all');

  const [activePractice, setActivePractice] = useState<{
    mode: PracticeMode;
    queue: WordItem[];
    pool: WordItem[];
    sourceOverride?: string;
  } | null>(null);

  // Add custom word modal
  const [showAddWord, setShowAddWord] = useState(false);
  const [newKr, setNewKr] = useState('');
  const [newRom, setNewRom] = useState('');
  const [newUz, setNewUz] = useState('');
  const [newEx, setNewEx] = useState('');
  const [toastMsg, setToastMsg] = useState<string | null>(null);

  // Sync theme
  useEffect(() => {
    applyThemeToDom(state.set.mode, state.set.accent);
  }, [state.set.mode, state.set.accent]);

  // Listen to system dark mode changes if mode === 'system'
  useEffect(() => {
    const mq = window.matchMedia('(prefers-color-scheme: dark)');
    const handler = () => {
      if (state.set.mode === 'system') applyThemeToDom('system', state.set.accent);
    };
    mq.addEventListener?.('change', handler);
    return () => mq.removeEventListener?.('change', handler);
  }, [state.set.mode, state.set.accent]);

  const showToast = useCallback((msg: string) => {
    setToastMsg(msg);
    setTimeout(() => {
      setToastMsg((cur) => (cur === msg ? null : cur));
    }, 2600);
  }, []);

  const updateState = useCallback((updater: (prev: UserState) => UserState) => {
    setState((prev) => {
      const next = updater(prev);
      saveUserState(next);
      return next;
    });
  }, []);

  // Build deduplicated word list strictly from Seoul Korean 1A PDF (in topic/page sequence) + user's custom words
  const allWords: WordItem[] = useMemo(() => {
    const map = new Map<string, WordItem>();
    const pushItem = (item: WordItem) => {
      const k = wordKey(item);
      if (!map.has(k)) map.set(k, item);
    };
    SEOUL_WORDS.forEach(pushItem);
    state.custom.forEach((c) =>
      pushItem({
        kr: c.kr,
        rom: c.rom,
        uz: c.uz,
        ex: c.ex,
        exUz: c.exUz,
        g: 'mine',
        custom: true,
      })
    );
    return Array.from(map.values());
  }, [state.custom]);

  const dueWords = useMemo(() => {
    const now = Date.now();
    return allWords.filter((w) => {
      const e = state.srs[wordKey(w)];
      return e && e.due <= now;
    });
  }, [allWords, state.srs]);

  const wordOfTheDay = useMemo(() => {
    const candidates = SEOUL_WORDS;
    if (!candidates.length) return null;
    const dayIndex = Math.floor(Date.now() / 86400000);
    return candidates[dayIndex % candidates.length];
  }, []);

  const handleSpeak = useCallback(
    async (text: string) => {
      const ok = await speakKorean(text, state.set.speechRate || 1);
      if (!ok) {
        showToast("Brauzeringizda koreys ovozi topilmadi (o'qilishi ko'rsatilgan).");
      }
    },
    [state.set.speechRate, showToast]
  );

  const itemsForSource = useCallback(
    (src: string): WordItem[] => {
      if (src === 'due') return dueWords;
      if (src === 'fav') return allWords.filter((w) => !!state.fav[wordKey(w)]);
      if (src === 'mine') return allWords.filter((w) => !!w.custom);
      if (src === 'known') return allWords.filter((w) => !!state.known[wordKey(w)]);
      if (src === 'todo') return allWords.filter((w) => !state.known[wordKey(w)]);
      if (src === 'book1a') return allWords.filter((w) => w.g.startsWith('1a-'));
      if (src.startsWith('letter:')) {
        const ltr = src.slice('letter:'.length);
        return allWords.filter((w) => w.letter === ltr);
      }
      if (src.startsWith('stg')) {
        const stNum = Number(src.slice(3));
        return allWords.filter((w) => getSrsStage(state.srs[wordKey(w)], !!state.known[wordKey(w)]) === stNum);
      }
      if (src !== 'all') return allWords.filter((w) => w.g === src);
      return allWords;
    },
    [allWords, dueWords, state.fav, state.known, state.srs, state.custom]
  );

  const recordAnswer = useCallback(
    (word: WordItem | null, ok: boolean, skipSrs = false) => {
      updateState((prev) => {
        const today = dayStr();
        const yest = yesterdayStr();
        const stats = { ...prev.stats };

        if (stats.last !== today) {
          stats.streak = stats.last === yest ? stats.streak + 1 : 1;
          stats.last = today;
        }
        if (stats.streak > stats.best) stats.best = stats.streak;
        if (stats.day !== today) {
          stats.day = today;
          stats.today = 0;
        }

        const prevDay = prev.days[today] || [0, 0];
        const days = {
          ...prev.days,
          [today]: [prevDay[0] + 1, prevDay[1] + (ok ? 1 : 0)] as [number, number],
        };

        const known = { ...prev.known };
        const srs = { ...prev.srs };

        if (word) {
          const k = wordKey(word);
          if (ok && !known[k]) {
            known[k] = 1;
            stats.today += 1;
          } else if (!ok && known[k]) {
            delete known[k];
          }
          if (!skipSrs) {
            srs[k] = computeSrsUpdate(srs[k], ok);
          }
        }

        return { ...prev, stats, days, known, srs };
      });
    },
    [updateState]
  );

  const toggleFav = useCallback(
    (kr: string) => {
      updateState((prev) => {
        const fav = { ...prev.fav };
        if (fav[kr]) delete fav[kr];
        else fav[kr] = 1;
        return { ...prev, fav };
      });
    },
    [updateState]
  );

  const toggleKnown = useCallback(
    (kr: string) => {
      updateState((prev) => {
        const known = { ...prev.known };
        const stats = { ...prev.stats };
        const today = dayStr();
        if (stats.day !== today) {
          stats.day = today;
          stats.today = 0;
        }
        if (known[kr]) {
          delete known[kr];
        } else {
          known[kr] = 1;
          stats.today += 1;
        }
        return { ...prev, known, stats };
      });
    },
    [updateState]
  );

  const startPracticeSession = useCallback(
    (mode: PracticeMode, sourceOverride?: string) => {
      const src = sourceOverride || practiceSource;
      let list = itemsForSource(src);
      if (!list.length) {
        showToast(
          src === 'due'
            ? "Hozircha takrorlash kerak so'z yo'q."
            : "Bu bo'limda hozircha so'z topilmadi."
        );
        return;
      }
      const pool = src === 'due' ? allWords : list.length >= 4 ? list : allWords;
      if (mode === 'quiz' && pool.length < 4) {
        showToast("Test uchun kamida 4 ta so'z kerak.");
        return;
      }
      if (mode === 'fill') {
        list = list.filter((w) => !!w.ex);
        if (list.length < 3) {
          showToast("Misol gapli so'zlar yetarli emas. Boshqa bo'lim tanlang.");
          return;
        }
      }
      if (mode === 'match' && list.length < 5) {
        showToast("Juftlash uchun kamida 5 ta so'z kerak.");
        return;
      }

      const dueSet = new Set(dueWords.map((d) => wordKey(d)));
      const dues = shuffleArray(list.filter((w) => dueSet.has(wordKey(w))));
      const unk = shuffleArray(list.filter((w) => !dueSet.has(wordKey(w)) && !state.known[wordKey(w)]));
      const kn = shuffleArray(list.filter((w) => !dueSet.has(wordKey(w)) && !!state.known[wordKey(w)]));
      let queue = [...dues, ...unk, ...kn].slice(0, mode === 'cards' ? 20 : 10);
      if (mode === 'match') {
        queue = queue.slice(0, Math.max(5, Math.floor(queue.length / 5) * 5));
      }

      setActivePractice({ mode, queue, pool, sourceOverride });
      window.scrollTo({ top: 0 });
    },
    [practiceSource, itemsForSource, allWords, dueWords, state.known, showToast]
  );

  const handleAddCustomWord = (e: React.FormEvent) => {
    e.preventDefault();
    const kr = newKr.trim();
    const uz = newUz.trim();
    if (!kr || !uz) return;
    if (allWords.some((w) => w.kr === kr)) {
      showToast("Bu koreyscha so'z lug'atda allaqachon bor.");
      return;
    }
    updateState((prev) => ({
      ...prev,
      custom: [
        { kr, rom: newRom.trim(), uz, ex: newEx.trim(), t: Date.now() },
        ...prev.custom,
      ],
    }));
    setNewKr('');
    setNewRom('');
    setNewUz('');
    setNewEx('');
    setShowAddWord(false);
    showToast("Yangi so'z qo'shildi");
  };

  const handleExportJson = () => {
    const blob = new Blob(
      [JSON.stringify({ app: 'koreanuz', v: 1, exported: new Date().toISOString(), data: state }, null, 2)],
      { type: 'application/json' }
    );
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = `koreanuz-${dayStr()}.json`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(a.href), 2000);
    showToast('Zaxira fayli yuklab olindi');
  };

  const handleImportJson = (file: File) => {
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const parsed = JSON.parse(String(reader.result));
        const d = parsed?.data || parsed;
        if (!d || typeof d !== 'object' || !d.set) throw new Error('Invalid');
        const merged = { ...loadUserState(), ...d };
        saveUserState(merged);
        setState(merged);
        showToast("Ma'lumotlar muvaffaqiyatli tiklandi");
      } catch {
        showToast("Fayl formati noto'g'ri.");
      }
    };
    reader.readAsText(file);
  };

  const navItems: { id: TabId; label: string; icon: React.ReactNode }[] = [
    { id: 'home', label: 'Bosh', icon: <Home className="w-5 h-5" /> },
    { id: 'library', label: 'So‘zlar', icon: <BookOpen className="w-5 h-5" /> },
    { id: 'practice', label: 'Mashq', icon: <Zap className="w-5 h-5" /> },
    { id: 'profile', label: 'Profil', icon: <User className="w-5 h-5" /> },
  ];

  // Fullscreen practice session

  if (activePractice) {
    return (
      <div className="min-h-dvh bg-[var(--bg)] text-[var(--text)]">
        <PracticeSession
          mode={activePractice.mode}
          queue={activePractice.queue}
          pool={activePractice.pool}
          dir={state.set.dir}
          showRom={state.set.showRom}
          onSpeak={handleSpeak}
          onAnswer={(w, ok) => recordAnswer(w, ok, false)}
          onRestart={() => startPracticeSession(activePractice.mode, activePractice.sourceOverride)}
          onClose={() => setActivePractice(null)}
        />
        {toastMsg && (
          <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 px-4 py-2.5 rounded-xl bg-slate-900 text-white text-sm font-semibold shadow-lg">
            {toastMsg}
          </div>
        )}
      </div>
    );
  }

  return (
    <div className="min-h-dvh bg-[var(--bg)] text-[var(--text)] pb-24 md:pb-12">
      {/* Desktop Top Bar (3 zones: Brand — Nav Links — Primary Action) */}
      <header className="hidden md:block sticky top-0 z-30 bg-[var(--surface)]/90 backdrop-blur-md border-b border-[var(--line)]">
        <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between gap-8">
          <button
            type="button"
            onClick={() => setTab('home')}
            className="text-lg font-extrabold tracking-tight text-[var(--text)] whitespace-nowrap shrink-0"
          >
            koreanuz
          </button>

          <nav className="flex items-center gap-6">
            {navItems.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setTab(item.id)}
                className={`text-sm font-semibold whitespace-nowrap shrink-0 transition-colors py-1 border-b-2 ${
                  tab === item.id
                    ? 'text-[var(--acc-text)] border-[var(--acc)]'
                    : 'text-[var(--mute)] border-transparent hover:text-[var(--text)]'
                }`}
              >
                {item.label}
              </button>
            ))}
          </nav>

          <div className="flex items-center gap-2.5 shrink-0">
            <PWAInstallButton variant="compact" />
            <button
              type="button"
              onClick={() => {
                if (dueWords.length) startPracticeSession('cards', 'due');
                else startPracticeSession('cards', 'todo');
              }}
              className="px-4 py-2 rounded-xl bg-[var(--acc)] text-white text-sm font-bold hover:bg-[var(--acc-hover)] transition-colors whitespace-nowrap shrink-0"
            >
              Mashq boshlash
            </button>
          </div>
        </div>
      </header>

      {/* Main Content Container */}
      <main className="max-w-6xl mx-auto px-4 sm:px-6 pt-5 sm:pt-7">
        {tab === 'home' && (
          <HomeView
            state={state}
            allWords={allWords}
            dueWords={dueWords}
            wordOfTheDay={wordOfTheDay}
            onNavigateTab={setTab}
            onOpenGroup={(gId) => {
              setLibSource(gId);
              setTab('library');
            }}
            onStartQuickPractice={() => {
              if (dueWords.length) startPracticeSession('cards', 'due');
              else startPracticeSession('cards', 'todo');
            }}
            onStartDueReview={() => startPracticeSession('cards', 'due')}
            onSpeak={handleSpeak}
            onToggleFav={toggleFav}
          />
        )}

        {tab === 'library' && (
          <LibraryView
            state={state}
            allWords={allWords}
            source={libSource}
            onChangeSource={setLibSource}
            onSpeak={handleSpeak}
            onToggleFav={toggleFav}
            onToggleKnown={toggleKnown}
            onOpenAddWord={() => setShowAddWord(true)}
          />
        )}

        {tab === 'practice' && (
          <PracticeView
            state={state}
            allWords={allWords}
            dueWords={dueWords}
            source={practiceSource}
            onChangeSource={setPracticeSource}
            onChangeDir={(dir: StudyDir) =>
              updateState((prev) => ({ ...prev, set: { ...prev.set, dir } }))
            }
            onStartSession={startPracticeSession}
          />
        )}

        {tab === 'profile' && (
          <ProfileView
            state={state}
            allWords={allWords}
            onUpdateSettings={(patch) =>
              updateState((prev) => ({ ...prev, set: { ...prev.set, ...patch } }))
            }
            onOpenAddWord={() => setShowAddWord(true)}
            onDeleteCustomWord={(kr) =>
              updateState((prev) => ({
                ...prev,
                custom: prev.custom.filter((c) => c.kr !== kr),
              }))
            }
            onExportJson={handleExportJson}
            onImportJson={handleImportJson}
          />
        )}
      </main>

      {/* Mobile Fixed Bottom Navigation Bar (<= 64px height) */}
      <nav
        aria-label="Asosiy menyu"
        className="md:hidden fixed bottom-0 left-0 right-0 z-40 h-16 bg-[var(--surface)]/95 backdrop-blur-md border-t border-[var(--line)] grid grid-cols-4 items-center"
      >
        {navItems.map((item) => {
          const active = tab === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => setTab(item.id)}
              className={`min-h-[48px] flex flex-col items-center justify-center gap-0.5 transition-colors ${
                active ? 'text-[var(--acc-text)] font-bold' : 'text-[var(--mute)] font-medium'
              }`}
            >
              {item.icon}
              <span className="text-[11px] leading-none">{item.label}</span>
            </button>
          );
        })}
      </nav>

      {/* Add Custom Word Modal */}
      {showAddWord && (
        <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-4">
          <div
            className="absolute inset-0 bg-black/50 backdrop-blur-xs"
            onClick={() => setShowAddWord(false)}
          />
          <form
            onSubmit={handleAddCustomWord}
            className="relative z-10 w-full sm:max-w-md bg-[var(--surface)] border border-[var(--line)] rounded-t-3xl sm:rounded-3xl p-5 space-y-4"
          >
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-extrabold">Yangi koreyscha so‘z qo‘shish</h2>
              <button
                type="button"
                onClick={() => setShowAddWord(false)}
                className="w-10 h-10 rounded-full bg-[var(--surface-2)] flex items-center justify-center"
                aria-label="Yopish"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="space-y-3">
              <div>
                <label className="block text-xs font-semibold text-[var(--mute)] mb-1">
                  Koreyscha so‘z (Hangul) *
                </label>
                <input
                  type="text"
                  required
                  value={newKr}
                  onChange={(e) => setNewKr(e.target.value)}
                  placeholder="Masalan: 도서관"
                  className="w-full min-h-[46px] px-3.5 rounded-xl border border-[var(--line)] bg-[var(--surface-2)] font-kr text-base outline-none focus:border-[var(--acc)]"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-[var(--mute)] mb-1">
                  O‘qilishi (ixtiyoriy)
                </label>
                <input
                  type="text"
                  value={newRom}
                  onChange={(e) => setNewRom(e.target.value)}
                  placeholder="Masalan: doseogwan"
                  className="w-full min-h-[46px] px-3.5 rounded-xl border border-[var(--line)] bg-[var(--surface-2)] text-sm outline-none focus:border-[var(--acc)]"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-[var(--mute)] mb-1">
                  O‘zbekcha ma’nosi *
                </label>
                <input
                  type="text"
                  required
                  value={newUz}
                  onChange={(e) => setNewUz(e.target.value)}
                  placeholder="Masalan: kutubxona"
                  className="w-full min-h-[46px] px-3.5 rounded-xl border border-[var(--line)] bg-[var(--surface-2)] text-sm outline-none focus:border-[var(--acc)]"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-[var(--mute)] mb-1">
                  Misol gap (ixtiyoriy)
                </label>
                <input
                  type="text"
                  value={newEx}
                  onChange={(e) => setNewEx(e.target.value)}
                  placeholder="Masalan: 도서관에서 공부해요."
                  className="w-full min-h-[46px] px-3.5 rounded-xl border border-[var(--line)] bg-[var(--surface-2)] font-kr text-sm outline-none focus:border-[var(--acc)]"
                />
              </div>
            </div>

            <button
              type="submit"
              className="w-full min-h-[48px] rounded-xl bg-[var(--acc)] text-white font-bold text-sm hover:bg-[var(--acc-hover)] transition-colors"
            >
              Saqlash
            </button>
          </form>
        </div>
      )}

      {/* Offline Banner */}
      <OfflineIndicator />

      {/* Toast message */}
      {toastMsg && (
        <div className="fixed bottom-20 md:bottom-6 left-1/2 -translate-x-1/2 z-50 px-4 py-2.5 rounded-xl bg-slate-900 dark:bg-slate-100 text-white dark:text-slate-900 text-sm font-semibold shadow-lg">
          {toastMsg}
        </div>
      )}
    </div>
  );
}
