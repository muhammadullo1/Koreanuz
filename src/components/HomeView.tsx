import React from 'react';
import {
  ChevronRight,
  Flame,
  Repeat,
  SlidersHorizontal,
  Star,
  Volume2,
} from 'lucide-react';
import { CHAPTER_GROUPS } from '../data/seoulKorean';
import { TabId, UserState, WordItem } from '../types';
import { getGreeting, getStreakNow, pct, wordKey } from '../utils/srs';
import { ProgressRing } from './Icons';
import { PWAInstallButton } from './PWAInstallButton';

interface HomeViewProps {
  state: UserState;
  allWords: WordItem[];
  dueWords: WordItem[];
  wordOfTheDay: WordItem | null;
  onNavigateTab: (tab: TabId) => void;
  onOpenGroup: (groupId: string) => void;
  onStartQuickPractice: () => void;
  onStartDueReview: () => void;
  onSpeak: (text: string) => void;
  onToggleFav: (key: string) => void;
}

export const HomeView: React.FC<HomeViewProps> = ({
  state,
  allWords,
  dueWords,
  wordOfTheDay,
  onNavigateTab,
  onOpenGroup,
  onStartQuickPractice,
  onStartDueReview,
  onSpeak,
  onToggleFav,
}) => {
  const streak = getStreakNow(state.stats);
  const goal = state.set.goal || 10;
  const todayCount = state.stats.day === new Date().toISOString().slice(0, 10) ? state.stats.today : 0;
  const knownTotal = allWords.filter((w) => !!state.known[wordKey(w)]).length;

  const countForGroup = (gId: string) => {
    const list = allWords.filter((w) => w.g === gId);
    const known = list.filter((w) => !!state.known[wordKey(w)]).length;
    return { total: list.length, known };
  };

  const wotdKey = wordOfTheDay ? wordKey(wordOfTheDay) : '';

  return (
    <div className="space-y-6">
      {/* Mobile compact header */}
      <div className="flex items-center justify-between gap-3 md:hidden">
        <div>
          <div className="text-xl font-extrabold tracking-tight">koreanuz</div>
          <div className="text-xs text-[var(--mute)]">{getGreeting()}, {state.set.name}</div>
        </div>
        <div className="flex items-center gap-2 shrink-0">
          <PWAInstallButton variant="compact" />
          <button
            type="button"
            onClick={() => onNavigateTab('profile')}
            className="w-11 h-11 rounded-xl bg-[var(--surface)] border border-[var(--line)] flex items-center justify-center hover:border-[var(--acc)]"
            aria-label="Sozlamalar"
          >
            <SlidersHorizontal className="w-5 h-5" />
          </button>
        </div>
      </div>

      {/* Hero + Word of the Day split on desktop */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
        <section
          className="lg:col-span-7 rounded-3xl p-6 text-white relative overflow-hidden flex flex-col justify-between"
          style={{
            background: 'linear-gradient(135deg, var(--acc), color-mix(in srgb, var(--acc) 55%, #091326))',
          }}
        >
          <div className="flex items-start justify-between gap-4">
            <div>
              <div className="inline-flex items-center gap-1.5 text-sm font-semibold text-white/90">
                <Flame className="w-4 h-4" />
                <span className="tabular-nums">{streak} kunlik seriya</span>
                <span aria-hidden="true">·</span>
                <span className="tabular-nums">{knownTotal}/{allWords.length} so‘z</span>
              </div>
              <div className="mt-3 text-4xl sm:text-5xl font-extrabold tracking-tight tabular-nums leading-none">
                {todayCount}
                <span className="text-2xl font-semibold text-white/75">/{goal}</span>
              </div>
              <p className="text-sm text-white/85 mt-2">
                Bugun o‘rganilgan yangi koreyscha so‘zlar
              </p>
            </div>

            <div className="relative w-[88px] h-[88px] shrink-0">
              <ProgressRing progress={todayCount / goal} />
              <div className="absolute inset-0 flex items-center justify-center text-base font-extrabold tabular-nums">
                {Math.min(100, Math.round((todayCount / goal) * 100))}%
              </div>
            </div>
          </div>

          <div className="mt-6 flex flex-wrap gap-3">
            <button
              type="button"
              onClick={onStartQuickPractice}
              className="min-h-[46px] px-5 py-2.5 rounded-xl bg-white text-slate-900 font-bold text-sm inline-flex items-center gap-2 hover:bg-slate-100 transition-colors whitespace-nowrap"
            >
              Mashq boshlash
              <ChevronRight className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => onNavigateTab('library')}
              className="min-h-[46px] px-4 py-2.5 rounded-xl bg-white/15 text-white font-semibold text-sm inline-flex items-center gap-2 hover:bg-white/25 transition-colors whitespace-nowrap"
            >
              So‘zlar lug‘ati
            </button>
          </div>
        </section>

        {wordOfTheDay && (
          <section className="lg:col-span-5 rounded-3xl border border-[var(--line)] bg-[var(--surface)] p-6 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-semibold text-[var(--mute)]">
                  Kun so‘zi · Seoul Korean 1A
                  {wordOfTheDay.page ? ` · ${wordOfTheDay.page}-bet` : ''}
                </span>
                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={() => onSpeak(wordOfTheDay.kr)}
                    className="w-10 h-10 rounded-full bg-[var(--surface-2)] text-[var(--text)] flex items-center justify-center hover:text-[var(--acc-text)] transition-colors"
                    aria-label="Talaffuzni eshitish"
                  >
                    <Volume2 className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => onToggleFav(wotdKey)}
                    className={`w-10 h-10 rounded-full flex items-center justify-center transition-colors ${
                      state.fav[wotdKey]
                        ? 'bg-amber-500/15 text-amber-500'
                        : 'bg-[var(--surface-2)] text-[var(--mute)] hover:text-amber-500'
                    }`}
                    aria-label="Sevimlilarga qo‘shish"
                  >
                    <Star className={`w-4 h-4 ${state.fav[wotdKey] ? 'fill-current' : ''}`} />
                  </button>
                </div>
              </div>

              <div className="mt-3">
                <div className="font-kr text-3xl font-extrabold tracking-tight text-[var(--text)]">
                  {wordOfTheDay.kr}
                </div>
                {state.set.showRom && (
                  <div className="text-sm text-[var(--acc-text)] font-medium mt-0.5">
                    [{wordOfTheDay.rom}]
                  </div>
                )}
                <div className="text-lg font-semibold mt-2">{wordOfTheDay.uz}</div>
                {wordOfTheDay.en && (
                  <div className="text-xs text-[var(--mute)] mt-0.5">{wordOfTheDay.en}</div>
                )}
              </div>
            </div>

            {wordOfTheDay.ex && (
              <div className="mt-4 pt-3 border-t border-[var(--line)] text-sm">
                <div className="font-kr text-[var(--text)]">{wordOfTheDay.ex}</div>
                {wordOfTheDay.exUz && (
                  <div className="text-xs text-[var(--mute)] mt-0.5">{wordOfTheDay.exUz}</div>
                )}
              </div>
            )}
          </section>
        )}
      </div>

      {/* SRS Due Review Banner */}
      {dueWords.length > 0 && (
        <button
          type="button"
          onClick={onStartDueReview}
          className="w-full text-left rounded-2xl border border-[var(--line)] bg-[var(--surface)] p-4 hover:border-[var(--acc)] transition-colors flex items-center justify-between gap-4"
        >
          <div className="flex items-center gap-3.5">
            <div className="w-11 h-11 rounded-xl bg-[var(--acc-soft)] text-[var(--acc-text)] flex items-center justify-center shrink-0">
              <Repeat className="w-5 h-5" />
            </div>
            <div>
              <div className="font-bold">Takrorlash vaqti keldi</div>
              <div className="text-sm text-[var(--mute)] tabular-nums">
                {dueWords.length} ta so‘z eslab qolish uchun takrorlashni kutmoqda
              </div>
            </div>
          </div>
          <span className="text-sm font-semibold text-[var(--acc-text)] inline-flex items-center gap-1 whitespace-nowrap shrink-0">
            Boshlash <ChevronRight className="w-4 h-4" />
          </span>
        </button>
      )}

      {/* Sequential Topic Sections (1과–8과 from Seoul Korean 1A PDF) */}
      <div>
        <div className="flex items-baseline justify-between mb-3 gap-2">
          <div>
            <h2 className="text-lg font-bold tracking-tight">Mavzu bo‘yicha bo‘limlar</h2>
            <p className="text-xs text-[var(--mute)]">
              서울대 한국어 1A · {CHAPTER_GROUPS.length} ta mavzu · {allWords.length} ta so‘z (sahifalar ketma-ketligida)
            </p>
          </div>
          <button
            type="button"
            onClick={() => onOpenGroup('all')}
            className="text-xs font-semibold text-[var(--acc-text)] hover:underline whitespace-nowrap shrink-0"
          >
            Barchasini ko‘rish
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-3">
          {CHAPTER_GROUPS.map((g) => {
            const c = countForGroup(g.id);
            const p = pct(c.known, c.total);
            return (
              <button
                key={g.id}
                type="button"
                onClick={() => onOpenGroup(g.id)}
                className="text-left rounded-2xl border border-[var(--line)] bg-[var(--surface)] p-4 hover:border-[var(--acc)] transition-colors flex flex-col justify-between gap-3"
              >
                <div>
                  <div className="flex items-center justify-between text-xs text-[var(--mute)] gap-2">
                    <span className="font-bold text-[var(--acc-text)]">{g.chapterNum}-bo‘lim</span>
                    <span className="truncate">{g.pageRange}</span>
                  </div>
                  <div className="font-kr font-bold text-base mt-1.5 line-clamp-1">{g.krTitle}</div>
                  <div className="text-sm font-semibold text-[var(--text)] mt-0.5 line-clamp-1">{g.name}</div>
                  <div className="text-xs text-[var(--mute)] mt-0.5 line-clamp-1">{g.desc}</div>
                </div>
                <div>
                  <div className="flex justify-between text-[11px] text-[var(--mute)] tabular-nums mb-1">
                    <span>{c.known}/{c.total} so‘z</span>
                    <span>{p}%</span>
                  </div>
                  <div className="h-1.5 rounded-full bg-[var(--surface-2)] overflow-hidden">
                    <div className="h-full bg-[var(--acc)] rounded-full" style={{ width: `${p}%` }} />
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
};
