import { completeWords } from './bank/complete-words';
import { dailyReading } from './bank/daily-reading';
import { academicReading } from './bank/academic-reading';
import { buildSentence } from './bank/build-sentence';
import { writeEmail, writeDiscussion } from './bank/writing';
import type { Item, TaskType, Register } from '@/lib/types';
import { parseBlanks } from '@/lib/grade';

export const BANK: Item[] = [
  ...completeWords,
  ...dailyReading,
  ...academicReading,
  ...buildSentence,
  ...writeEmail,
  ...writeDiscussion,
];

const BY_ID = new Map(BANK.map((i) => [i.id, i]));

export function getItem(id: string): Item | undefined {
  return BY_ID.get(id);
}

export function itemsOfType(type: TaskType, register?: Register): Item[] {
  return BANK.filter((i) => i.type === type && (!register || i.register === register));
}

/** Сколько «вопросов» (единиц проверки) внутри задания. */
export function questionCount(item: Item): number {
  switch (item.type) {
    case 'complete_words':
      return parseBlanks(item.text).filter((p) => p.kind === 'blank').length;
    case 'daily_reading':
    case 'academic_reading':
      return item.questions.length;
    default:
      return 1;
  }
}

/** id всех вопросов задания — нужно, чтобы собрать набор «Слабые места». */
export function questionIdsOf(item: Item): string[] {
  switch (item.type) {
    case 'complete_words':
      return parseBlanks(item.text)
        .filter((p) => p.kind === 'blank')
        .map((_, i) => `${item.id}-b${i + 1}`);
    case 'daily_reading':
    case 'academic_reading':
      return item.questions.map((q) => q.id);
    default:
      return [`${item.id}-q1`];
  }
}

export function bankStats() {
  const byType = {} as Record<TaskType, { items: number; questions: number }>;
  for (const item of BANK) {
    const t = item.type as TaskType;
    byType[t] ??= { items: 0, questions: 0 };
    byType[t].items++;
    byType[t].questions += questionCount(item);
  }
  const questions = BANK.reduce((s, i) => s + questionCount(i), 0);
  return { items: BANK.length, questions, byType };
}

/* ------------------------------ set builders ------------------------------ */

/** Детерминированный shuffle — один и тот же seed даёт один и тот же порядок. */
export function seededShuffle<T>(arr: T[], seed: number): T[] {
  const out = [...arr];
  let s = seed >>> 0 || 1;
  const rand = () => {
    // xorshift32
    s ^= s << 13;
    s ^= s >>> 17;
    s ^= s << 5;
    return ((s >>> 0) % 100000) / 100000;
  };
  for (let i = out.length - 1; i > 0; i--) {
    const j = Math.floor(rand() * (i + 1));
    [out[i], out[j]] = [out[j], out[i]];
  }
  return out;
}

export function hashSeed(s: string): number {
  let h = 2166136261;
  for (let i = 0; i < s.length; i++) {
    h ^= s.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

export interface DrillOptions {
  type: TaskType;
  register?: Register;
  count: number;
  seed: number;
}

export function buildDrill(o: DrillOptions): Item[] {
  const pool = itemsOfType(o.type, o.register);
  return seededShuffle(pool, o.seed).slice(0, Math.min(o.count, pool.length));
}

/**
 * Полный пробник: Reading Module 1 + 2, затем Writing.
 * Пропорции подогнаны под структуру реального теста
 * (два reading-модуля, каждый: 1 complete words + 2 daily + 1 academic).
 */
export function buildExam(seed: number): { items: Item[]; sections: { label: string; count: number }[] } {
  const cw = seededShuffle(itemsOfType('complete_words'), seed);
  const dr = seededShuffle(itemsOfType('daily_reading'), seed + 1);
  const ar = seededShuffle(itemsOfType('academic_reading'), seed + 2);
  const bs = seededShuffle(itemsOfType('build_sentence'), seed + 3);
  const we = seededShuffle(itemsOfType('write_email'), seed + 4);
  const wd = seededShuffle(itemsOfType('write_discussion'), seed + 5);

  const m1 = [cw[0], dr[0], dr[1], ar[0]].filter(Boolean);
  const m2 = [cw[1], dr[2], dr[3], ar[1]].filter(Boolean);
  const writing = [...bs.slice(0, 10), we[0], wd[0]].filter(Boolean);

  return {
    items: [...m1, ...m2, ...writing],
    sections: [
      { label: 'Reading — Module 1', count: m1.length },
      { label: 'Reading — Module 2', count: m2.length },
      { label: 'Writing', count: writing.length },
    ],
  };
}

/** Набор из заданий, где остались неотвеченные вопросы. */
export function buildWeakSet(weakQuestionIds: string[], limit = 8): Item[] {
  const wanted = new Set(weakQuestionIds);
  const picked: Item[] = [];
  for (const item of BANK) {
    if (questionIdsOf(item).some((q) => wanted.has(q))) picked.push(item);
    if (picked.length >= limit) break;
  }
  return picked;
}
