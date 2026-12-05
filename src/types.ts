export type ThemeMode = 'system' | 'light' | 'dark';
export type AccentId = 'sky' | 'emerald' | 'rose' | 'indigo' | 'amber';
export type StudyDir = 'kr-uz' | 'uz-kr';
export type TabId = 'home' | 'library' | 'practice' | 'profile';

export interface WordItem {
  id?: string;
  kr: string;
  rom: string;
  uz: string;
  en?: string;
  page?: string;
  letter?: string;
  ex?: string;
  exUz?: string;
  g: string; // chapter id
  pos?: string;
  custom?: boolean;
}

export interface ChapterGroup {
  id: string;
  book: '1A';
  chapterNum: number;
  name: string;
  krTitle: string;
  pageRange: string;
  desc: string;
}

export interface SrsEntry {
  rep: number;
  int: number; // days
  ef: number;
  due: number; // timestamp ms
  t: number; // last updated ms
}

export interface LessonDoneInfo {
  s: number; // 1..3 stars
  t: number; // timestamp
}

export interface UserSettings {
  name: string;
  mode: ThemeMode;
  accent: AccentId;
  dir: StudyDir;
  goal: number;
  showRom: boolean;
  speechRate: number; // 1.0 or 0.75
}

export interface UserStats {
  streak: number;
  best: number;
  last: string; // YYYY-MM-DD
  day: string; // YYYY-MM-DD
  today: number;
}

export interface CustomWord {
  kr: string;
  rom: string;
  uz: string;
  ex: string;
  exUz?: string;
  t: number;
}

export interface UserState {
  known: Record<string, number>;
  fav: Record<string, number>;
  srs: Record<string, SrsEntry>;
  days: Record<string, [number, number]>; // [answered, correct]
  path: {
    done: Record<string, LessonDoneInfo>;
    part: Record<string, Record<string, { p: number }>>;
  };
  custom: CustomWord[];
  set: UserSettings;
  stats: UserStats;
}

export type PracticeMode = 'cards' | 'quiz' | 'type' | 'fill' | 'listen' | 'match';
