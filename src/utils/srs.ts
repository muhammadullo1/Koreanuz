import { SrsEntry, UserState, WordItem } from '../types';

export const STORAGE_KEY = 'worduz_kr_1a_v2';
const LEGACY_STORAGE_KEY = 'worduz_kr_state';

export const DEFAULT_USER_STATE: UserState = {
  known: {},
  fav: {},
  srs: {},
  days: {},
  path: { done: {}, part: {} },
  custom: [],
  set: {
    name: "O'quvchi",
    mode: 'system',
    accent: 'sky',
    dir: 'kr-uz',
    goal: 10,
    showRom: true,
    speechRate: 1,
  },
  stats: {
    streak: 0,
    best: 0,
    last: '',
    day: '',
    today: 0,
  },
};

export function wordKey(w: Pick<WordItem, 'id' | 'kr'>): string {
  return w.id || w.kr;
}

export function dayStr(d = new Date()): string {
  return (
    d.getFullYear() +
    '-' +
    String(d.getMonth() + 1).padStart(2, '0') +
    '-' +
    String(d.getDate()).padStart(2, '0')
  );
}

export function yesterdayStr(): string {
  const d = new Date();
  d.setDate(d.getDate() - 1);
  return dayStr(d);
}

export function loadUserState(): UserState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      const legacyRaw = localStorage.getItem(LEGACY_STORAGE_KEY);
      if (legacyRaw) {
        const legacy = JSON.parse(legacyRaw);
        const fresh = structuredClone(DEFAULT_USER_STATE);
        fresh.set = { ...DEFAULT_USER_STATE.set, ...(legacy?.set || {}) };
        localStorage.setItem(STORAGE_KEY, JSON.stringify(fresh));
        return fresh;
      }
      return structuredClone(DEFAULT_USER_STATE);
    }
    const parsed = JSON.parse(raw);
    return {
      known: parsed.known || {},
      fav: parsed.fav || {},
      srs: parsed.srs || {},
      days: parsed.days || {},
      path: {
        done: parsed.path?.done || {},
        part: parsed.path?.part || {},
      },
      custom: Array.isArray(parsed.custom) ? parsed.custom : [],
      set: { ...DEFAULT_USER_STATE.set, ...(parsed.set || {}) },
      stats: { ...DEFAULT_USER_STATE.stats, ...(parsed.stats || {}) },
    };
  } catch {
    return structuredClone(DEFAULT_USER_STATE);
  }
}

export function saveUserState(state: UserState): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // storage quota ignored
  }
}

export function applyThemeToDom(mode: UserState['set']['mode'], accent: UserState['set']['accent']): void {
  const root = document.documentElement;
  const isDark =
    mode === 'dark' ||
    (mode === 'system' && window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches);
  root.classList.toggle('dark', isDark);
  root.setAttribute('data-accent', accent);
  const accentColors: Record<UserState['set']['accent'], string> = {
    sky: '#0284c7',
    emerald: '#059669',
    rose: '#e11d48',
    indigo: '#4f46e5',
    amber: '#d97706',
  };
  const meta = document.querySelector('meta[name="theme-color"]');
  if (meta) {
    meta.setAttribute('content', isDark ? '#0f172a' : accentColors[accent] || '#0284c7');
  }
}

export function computeSrsUpdate(prev: SrsEntry | undefined, ok: boolean, now = Date.now()): SrsEntry {
  const e: SrsEntry = prev
    ? { ...prev }
    : { rep: 0, int: 0, ef: 2.5, due: now, t: now };
  if (ok) {
    e.rep += 1;
    if (e.rep === 1) e.int = 1;
    else if (e.rep === 2) e.int = 3;
    else e.int = Math.round(e.int * e.ef);
    e.ef = Math.min(2.8, +(e.ef + 0.08).toFixed(2));
  } else {
    e.rep = 0;
    e.int = 0;
    e.ef = Math.max(1.3, +(e.ef - 0.2).toFixed(2));
  }
  e.due = now + (ok ? e.int * 86400000 : 12 * 3600000);
  e.t = now;
  return e;
}

export type SrsStageId = 1 | 2 | 3 | 4 | 5;

export function getSrsStage(entry: SrsEntry | undefined, isKnown: boolean): SrsStageId {
  if (!entry) return isKnown ? 2 : 1;
  if (entry.rep === 0) return 2;
  if (entry.int <= 2) return 3;
  if (entry.int <= 10) return 4;
  return 5;
}

export function normalizeAnswer(s: string): string {
  return String(s)
    .toLowerCase()
    .replace(/[’‘`ʻʼ´']/g, "'")
    .replace(/\(.*?\)/g, '')
    .replace(/[.,!?;:~–—]/g, '')
    .replace(/\s+/g, ' ')
    .trim();
}

export function isAnswerAccepted(word: WordItem, input: string, dir: 'kr-uz' | 'uz-kr', mode: string): boolean {
  const norm = normalizeAnswer(input);
  if (!norm) return false;
  if (mode === 'fill' || mode === 'listen' || dir === 'uz-kr') {
    const krNoParens = word.kr.replace(/\(.*?\)/g, '');
    const krWithParensRemoved = word.kr.replace(/[()]/g, '');
    const targets = [
      normalizeAnswer(word.kr),
      normalizeAnswer(krNoParens),
      normalizeAnswer(krWithParensRemoved),
      normalizeAnswer(word.kr.split(/[–—-]/)[0]),
    ];
    if (word.rom) targets.push(normalizeAnswer(word.rom));
    return targets.filter(Boolean).includes(norm);
  }
  const parts = word.uz
    .split(/[,;/]/)
    .map(normalizeAnswer)
    .filter(Boolean);
  parts.push(normalizeAnswer(word.uz));
  return parts.includes(norm);
}

export function shuffleArray<T>(arr: T[]): T[] {
  const copy = arr.slice();
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

export function getStreakNow(stats: UserState['stats']): number {
  const t = dayStr();
  const y = yesterdayStr();
  return stats.last === t || stats.last === y ? stats.streak : 0;
}

export function pct(a: number, b: number): number {
  return b ? Math.round((a / b) * 100) : 0;
}

export function getGreeting(): string {
  const h = new Date().getHours();
  if (h < 12) return 'Xayrli tong';
  if (h < 18) return 'Xayrli kun';
  return 'Xayrli kech';
}
