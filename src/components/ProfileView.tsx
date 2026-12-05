import React, { useRef, useState } from 'react';
import { Check, Download, Plus, Trash2, Upload } from 'lucide-react';
import { AccentId, StudyDir, ThemeMode, UserState, WordItem } from '../types';
import { dayStr, pct, wordKey } from '../utils/srs';
import { PWAInstallButton } from './PWAInstallButton';

interface ProfileViewProps {
  state: UserState;
  allWords: WordItem[];
  onUpdateSettings: (patch: Partial<UserState['set']>) => void;
  onOpenAddWord: () => void;
  onDeleteCustomWord: (kr: string) => void;
  onExportJson: () => void;
  onImportJson: (file: File) => void;
}

const ACCENTS: { id: AccentId; label: string; color: string }[] = [
  { id: 'sky', label: 'Osmon ko‘k', color: '#0284c7' },
  { id: 'emerald', label: 'Zumrad', color: '#059669' },
  { id: 'rose', label: 'Atirgul', color: '#e11d48' },
  { id: 'indigo', label: 'Indigo', color: '#4f46e5' },
  { id: 'amber', label: 'Zafaron', color: '#d97706' },
];

const WEEK_NAMES = ['Ya', 'Du', 'Se', 'Ch', 'Pa', 'Ju', 'Sh'];

export const ProfileView: React.FC<ProfileViewProps> = ({
  state,
  allWords,
  onUpdateSettings,
  onOpenAddWord,
  onDeleteCustomWord,
  onExportJson,
  onImportJson,
}) => {
  const [nameInput, setNameInput] = useState(state.set.name);
  const fileRef = useRef<HTMLInputElement>(null);

  const knownCount = allWords.filter((w) => !!state.known[wordKey(w)]).length;
  const favCount = allWords.filter((w) => !!state.fav[wordKey(w)]).length;
  const totalAnswered = Object.values(state.days).reduce((a, x) => a + x[0], 0);

  // Last 7 days bar chart
  const last7 = Array.from({ length: 7 }, (_, i) => {
    const d = new Date();
    d.setDate(d.getDate() - (6 - i));
    const key = dayStr(d);
    const e = state.days[key] || [0, 0];
    return {
      key,
      label: WEEK_NAMES[d.getDay()],
      answered: e[0],
      correct: e[1],
      isToday: i === 6,
    };
  });
  const maxAnswered = Math.max(1, ...last7.map((d) => d.answered));
  const weekTotal = last7.reduce((a, d) => a + d.answered, 0);
  const weekCorrect = last7.reduce((a, d) => a + d.correct, 0);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-extrabold tracking-tight">Profil va sozlamalar</h1>
        <p className="text-sm text-[var(--mute)]">
          Shaxsiy o‘quv muhitingizni o‘zingizga moslang
        </p>
      </div>

      {/* Learner summary + Name */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        <div className="lg:col-span-5 rounded-2xl border border-[var(--line)] bg-[var(--surface)] p-5 space-y-4">
          <div className="flex items-center gap-3.5">
            <div className="w-14 h-14 rounded-2xl bg-[var(--acc)] text-white flex items-center justify-center text-2xl font-extrabold shrink-0">
              {(state.set.name || 'O').charAt(0).toUpperCase()}
            </div>
            <div className="min-w-0 flex-1">
              <div className="text-xs text-[var(--mute)]">Shaxsiy profil</div>
              <div className="text-lg font-bold truncate">{state.set.name}</div>
            </div>
          </div>

          <form
            onSubmit={(e) => {
              e.preventDefault();
              const clean = nameInput.trim() || "O'quvchi";
              onUpdateSettings({ name: clean });
            }}
            className="flex gap-2"
          >
            <input
              type="text"
              value={nameInput}
              onChange={(e) => setNameInput(e.target.value)}
              placeholder="Ismingiz"
              className="flex-1 min-h-[44px] px-3.5 rounded-xl border border-[var(--line)] bg-[var(--surface-2)] text-sm outline-none focus:border-[var(--acc)]"
            />
            <button
              type="submit"
              className="min-h-[44px] px-4 rounded-xl bg-[var(--acc)] text-white text-sm font-semibold whitespace-nowrap"
            >
              Saqlash
            </button>
          </form>

          <div className="grid grid-cols-3 gap-2 pt-2 border-t border-[var(--line)] text-center">
            <div>
              <div className="text-xl font-extrabold tabular-nums">{knownCount}</div>
              <div className="text-[11px] text-[var(--mute)]">O‘rganilgan</div>
            </div>
            <div>
              <div className="text-xl font-extrabold tabular-nums">{favCount}</div>
              <div className="text-[11px] text-[var(--mute)]">Sevimli</div>
            </div>
            <div>
              <div className="text-xl font-extrabold tabular-nums">{totalAnswered}</div>
              <div className="text-[11px] text-[var(--mute)]">Jami javob</div>
            </div>
          </div>
        </div>

        {/* 7-Day Activity Chart */}
        <div className="lg:col-span-7 rounded-2xl border border-[var(--line)] bg-[var(--surface)] p-5 flex flex-col justify-between">
          <div>
            <div className="flex items-baseline justify-between gap-2">
              <h2 className="font-bold text-base">So‘nggi 7 kunlik faollik</h2>
              <span className="text-xs text-[var(--mute)] tabular-nums">
                {weekTotal} ta javob · {pct(weekCorrect, weekTotal)}% to‘g‘ri
              </span>
            </div>
          </div>

          <div className="grid grid-cols-7 gap-2 items-end h-36 pt-6">
            {last7.map((d) => {
              const h = d.answered ? Math.max(12, Math.round((d.answered / maxAnswered) * 100)) : 4;
              return (
                <div key={d.key} className="flex flex-col items-center gap-1.5 h-full justify-end">
                  <span className="text-[11px] font-semibold text-[var(--mute)] tabular-nums">
                    {d.answered || ''}
                  </span>
                  <div className="w-full max-w-[32px] flex-1 flex items-end justify-center">
                    <div
                      className={`w-full rounded-t-lg transition-all ${
                        d.answered > 0 ? 'bg-[var(--acc)]' : 'bg-[var(--surface-2)]'
                      }`}
                      style={{ height: `${h}%` }}
                    />
                  </div>
                  <span
                    className={`text-xs ${
                      d.isToday ? 'font-bold text-[var(--acc-text)]' : 'text-[var(--mute)]'
                    }`}
                  >
                    {d.label}
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Appearance & Study Preferences */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {/* Theme & Accent */}
        <div className="rounded-2xl border border-[var(--line)] bg-[var(--surface)] p-5 space-y-4">
          <h2 className="font-bold text-base">Ko‘rinish</h2>
          <div>
            <div className="text-xs font-semibold text-[var(--mute)] mb-2">Mavzu rejimi</div>
            <div className="grid grid-cols-3 gap-1.5 p-1 rounded-xl bg-[var(--surface-2)]">
              {(
                [
                  ['system', 'Tizim'],
                  ['light', 'Kunduzgi'],
                  ['dark', 'Tungi'],
                ] as [ThemeMode, string][]
              ).map(([m, label]) => (
                <button
                  key={m}
                  type="button"
                  onClick={() => onUpdateSettings({ mode: m })}
                  className={`min-h-[40px] rounded-lg text-sm font-semibold transition-colors ${
                    state.set.mode === m
                      ? 'bg-[var(--surface)] text-[var(--text)] shadow-xs'
                      : 'text-[var(--mute)]'
                  }`}
                >
                  {label}
                </button>
              ))}
            </div>
          </div>

          <div>
            <div className="text-xs font-semibold text-[var(--mute)] mb-2">Asosiy rang</div>
            <div className="flex items-center gap-3">
              {ACCENTS.map((a) => (
                <button
                  key={a.id}
                  type="button"
                  onClick={() => onUpdateSettings({ accent: a.id })}
                  aria-label={a.label}
                  className={`w-11 h-11 rounded-full flex items-center justify-center text-white border-2 transition-transform ${
                    state.set.accent === a.id
                      ? 'border-[var(--text)] scale-105'
                      : 'border-transparent'
                  }`}
                  style={{ backgroundColor: a.color }}
                >
                  {state.set.accent === a.id && <Check className="w-5 h-5" />}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Learning preferences */}
        <div className="rounded-2xl border border-[var(--line)] bg-[var(--surface)] p-5 space-y-4">
          <h2 className="font-bold text-base">O‘rganish sozlamalari</h2>

          <div>
            <div className="text-xs font-semibold text-[var(--mute)] mb-2">Kunlik maqsad (so‘z)</div>
            <div className="grid grid-cols-4 gap-1.5 p-1 rounded-xl bg-[var(--surface-2)]">
              {[5, 10, 15, 20].map((g) => (
                <button
                  key={g}
                  type="button"
                  onClick={() => onUpdateSettings({ goal: g })}
                  className={`min-h-[40px] rounded-lg text-sm font-semibold tabular-nums transition-colors ${
                    state.set.goal === g
                      ? 'bg-[var(--surface)] text-[var(--text)] shadow-xs'
                      : 'text-[var(--mute)]'
                  }`}
                >
                  {g}
                </button>
              ))}
            </div>
          </div>

          <div>
            <div className="text-xs font-semibold text-[var(--mute)] mb-2">Tarjima yo‘nalishi</div>
            <div className="grid grid-cols-2 gap-1.5 p-1 rounded-xl bg-[var(--surface-2)]">
              {(
                [
                  ['kr-uz', 'KR → UZ'],
                  ['uz-kr', 'UZ → KR'],
                ] as [StudyDir, string][]
              ).map(([d, label]) => (
                <button
                  key={d}
                  type="button"
                  onClick={() => onUpdateSettings({ dir: d })}
                  className={`min-h-[40px] rounded-lg text-sm font-semibold transition-colors ${
                    state.set.dir === d
                      ? 'bg-[var(--surface)] text-[var(--text)] shadow-xs'
                      : 'text-[var(--mute)]'
                  }`}
                >
                  {label}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3 pt-1">
            <button
              type="button"
              onClick={() => onUpdateSettings({ showRom: !state.set.showRom })}
              className="min-h-[44px] px-3 rounded-xl border border-[var(--line)] bg-[var(--surface-2)] text-xs font-semibold flex items-center justify-between gap-2"
            >
              <span>O‘qilish (lotin)</span>
              <span className="text-[var(--acc-text)] font-bold">
                {state.set.showRom ? 'Yoqilgan' : 'O‘chiq'}
              </span>
            </button>
            <button
              type="button"
              onClick={() =>
                onUpdateSettings({ speechRate: state.set.speechRate === 1 ? 0.75 : 1 })
              }
              className="min-h-[44px] px-3 rounded-xl border border-[var(--line)] bg-[var(--surface-2)] text-xs font-semibold flex items-center justify-between gap-2"
            >
              <span>Ovoz tezligi</span>
              <span className="text-[var(--acc-text)] font-bold tabular-nums">
                {state.set.speechRate === 1 ? '1.0x' : '0.75x (Sekin)'}
              </span>
            </button>
          </div>
        </div>
      </div>

      {/* Custom words + Backup */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        <div className="rounded-2xl border border-[var(--line)] bg-[var(--surface)] p-5 space-y-3">
          <div className="flex items-center justify-between">
            <h2 className="font-bold text-base">O‘z so‘zlarim ({state.custom.length})</h2>
            <button
              type="button"
              onClick={onOpenAddWord}
              className="min-h-[40px] px-3 rounded-xl bg-[var(--acc-soft)] text-[var(--acc-text)] text-xs font-bold inline-flex items-center gap-1.5"
            >
              <Plus className="w-4 h-4" />
              Qo‘shish
            </button>
          </div>
          {state.custom.length === 0 ? (
            <p className="text-sm text-[var(--mute)]">
              Hali shaxsiy so‘z qo‘shilmagan. Dars davomida uchragan yangi so‘zlarni qo‘shib borishingiz mumkin.
            </p>
          ) : (
            <div className="space-y-2 max-h-56 overflow-y-auto pr-1">
              {state.custom.map((c) => (
                <div
                  key={c.kr}
                  className="rounded-xl bg-[var(--surface-2)] px-3.5 py-2.5 flex items-center justify-between gap-2"
                >
                  <div className="min-w-0">
                    <div className="font-kr font-bold text-sm truncate">
                      {c.kr} {c.rom ? `[${c.rom}]` : ''}
                    </div>
                    <div className="text-xs text-[var(--mute)] truncate">{c.uz}</div>
                  </div>
                  <button
                    type="button"
                    onClick={() => onDeleteCustomWord(c.kr)}
                    className="w-9 h-9 rounded-lg flex items-center justify-center text-[var(--mute)] hover:text-[var(--bad)] shrink-0"
                    aria-label="O‘chirish"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="rounded-2xl border border-[var(--line)] bg-[var(--surface)] p-5 space-y-3 flex flex-col justify-between">
          <div>
            <h2 className="font-bold text-base">Natijalarni saqlash va tiklash</h2>
            <p className="text-sm text-[var(--mute)] mt-1">
              Barcha yodlangan so‘zlaringiz brauzerda saqlanadi. Xohlasangiz zaxira fayl sifatida yuklab olishingiz mumkin.
            </p>
          </div>
          <div className="grid grid-cols-2 gap-3 pt-2">
            <button
              type="button"
              onClick={onExportJson}
              className="min-h-[46px] px-4 rounded-xl bg-[var(--surface-2)] border border-[var(--line)] font-semibold text-sm inline-flex items-center justify-center gap-2 hover:border-[var(--acc)]"
            >
              <Download className="w-4 h-4" />
              Saqlash (JSON)
            </button>
            <button
              type="button"
              onClick={() => fileRef.current?.click()}
              className="min-h-[46px] px-4 rounded-xl bg-[var(--surface-2)] border border-[var(--line)] font-semibold text-sm inline-flex items-center justify-center gap-2 hover:border-[var(--acc)]"
            >
              <Upload className="w-4 h-4" />
              Tiklash
            </button>
            <input
              ref={fileRef}
              type="file"
              accept="application/json"
              className="hidden"
              onChange={(e) => {
                const file = e.target.files?.[0];
                if (file) onImportJson(file);
                e.target.value = '';
              }}
            />
          </div>
        </div>
      </div>

      {/* PWA Install Card */}
      <PWAInstallButton variant="card" />
    </div>
  );
};
