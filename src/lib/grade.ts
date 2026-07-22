import type {
  Item,
  GradedAnswer,
  WritingItem,
  CompleteWordsItem,
  ReadingItem,
  BuildSentenceItem,
  TaskType,
} from './types';

/* ------------------------- Complete the Words parser ---------------------- */

export type Piece = { kind: 'text'; value: string } | { kind: 'blank'; value: string; index: number };

/** Разбирает `text` с маркерами {{ght}} на куски. Индексы пропусков — с нуля. */
export function parseBlanks(text: string): Piece[] {
  const out: Piece[] = [];
  const re = /\{\{([^}]+)\}\}/g;
  let last = 0;
  let m: RegExpExecArray | null;
  let idx = 0;
  while ((m = re.exec(text)) !== null) {
    if (m.index > last) out.push({ kind: 'text', value: text.slice(last, m.index) });
    out.push({ kind: 'blank', value: m[1], index: idx++ });
    last = m.index + m[0].length;
  }
  if (last < text.length) out.push({ kind: 'text', value: text.slice(last) });
  return out;
}

/* ------------------------------ normalisation ----------------------------- */

export function normLetters(s: string): string {
  return s.trim().toLowerCase().replace(/\s+/g, '');
}

export function normSentence(s: string): string {
  return s
    .trim()
    .toLowerCase()
    .replace(/[’']/g, "'")
    .replace(/[.,!?;:]+$/g, '')
    .replace(/\s+/g, ' ');
}

export function countWords(s: string): number {
  const t = s.trim();
  if (!t) return 0;
  return t.split(/\s+/).filter((w) => /[a-zA-Z0-9']/.test(w)).length;
}

/* --------------------------------- writing -------------------------------- */

const CONNECTORS = [
  'however',
  'although',
  'though',
  'because',
  'therefore',
  'moreover',
  'furthermore',
  'in addition',
  'for example',
  'for instance',
  'on the other hand',
  'while',
  'whereas',
  'since',
  'as a result',
  'in contrast',
  'nevertheless',
  'that said',
  'even if',
  'rather than',
];

export interface WritingReport {
  words: number;
  sentences: number;
  avgSentenceLen: number;
  lexicalVariety: number;
  connectorsUsed: string[];
  coverage: { label: string; hit: boolean }[];
  /** 0..1 — доля автоматического балла. */
  score: number;
  /** Разбивка для UI. */
  breakdown: { label: string; got: number; max: number; note: string }[];
  flags: string[];
}

/**
 * Авто-оценка письменного ответа.
 *
 * ЧЕСТНО О ГРАНИЦАХ: машина здесь измеряет объём, структуру, связность
 * и покрытие пунктов задания. Она НЕ оценивает качество аргумента и не
 * заменяет живого проверяющего — поэтому рядом всегда идёт чек-лист
 * для самопроверки. Итоговый балл задания = авто-часть + чек-лист.
 */
export function gradeWriting(item: WritingItem, text: string): WritingReport {
  const words = countWords(text);
  const sentenceParts = text
    .split(/[.!?]+\s|[.!?]+$/)
    .map((s) => s.trim())
    .filter(Boolean);
  const sentences = sentenceParts.length;
  const avgSentenceLen = sentences ? words / sentences : 0;

  const tokens = text.toLowerCase().match(/[a-z']+/g) ?? [];
  const lexicalVariety = tokens.length ? new Set(tokens).size / tokens.length : 0;

  const lower = text.toLowerCase();
  const connectorsUsed = CONNECTORS.filter((c) => lower.includes(c));

  const coverage = item.coverage.map((c) => ({
    label: c.label,
    hit: c.keywords.some((k) => lower.includes(k.toLowerCase())),
  }));

  const breakdown: WritingReport['breakdown'] = [];
  const flags: string[] = [];

  // 1. Объём — 30%
  const target = item.minWords;
  let lenScore: number;
  let lenNote: string;
  if (words === 0) {
    lenScore = 0;
    lenNote = 'Ответ пуст.';
  } else if (words < target * 0.6) {
    lenScore = 0.25;
    lenNote = `${words} слов — сильно ниже ориентира ${target}.`;
  } else if (words < target) {
    lenScore = 0.6;
    lenNote = `${words} слов — чуть ниже ориентира ${target}.`;
  } else if (words <= target * 2.2) {
    lenScore = 1;
    lenNote = `${words} слов — в целевом диапазоне.`;
  } else {
    lenScore = 0.75;
    lenNote = `${words} слов — заметно длиннее нужного; на реальном экзамене это стоит времени.`;
    flags.push('Ответ длиннее, чем требуется. Объём сам по себе баллов не добавляет.');
  }
  breakdown.push({ label: 'Объём', got: lenScore * 30, max: 30, note: lenNote });

  // 2. Покрытие пунктов задания — 40%
  const hits = coverage.filter((c) => c.hit).length;
  const covScore = coverage.length ? hits / coverage.length : 0;
  breakdown.push({
    label: 'Пункты задания',
    got: covScore * 40,
    max: 40,
    note: `Признаки раскрытия найдены у ${hits} из ${coverage.length} пунктов.`,
  });
  for (const c of coverage) {
    if (!c.hit) flags.push(`Пункт «${c.label}» не найден в ответе — проверь, раскрыт ли он.`);
  }

  // 3. Структура и связность — 30%
  let structScore = 0;
  const notes: string[] = [];
  if (sentences >= 4) structScore += 0.4;
  else notes.push(`предложений всего ${sentences}`);

  if (avgSentenceLen >= 8 && avgSentenceLen <= 26) structScore += 0.3;
  else if (sentences > 0) {
    notes.push(
      avgSentenceLen < 8
        ? `средняя длина ${avgSentenceLen.toFixed(1)} слов — предложения рубленые`
        : `средняя длина ${avgSentenceLen.toFixed(1)} слов — предложения перегружены`
    );
  }

  if (connectorsUsed.length >= 2) structScore += 0.3;
  else notes.push(`связок найдено ${connectorsUsed.length} — нужно минимум 2`);

  breakdown.push({
    label: 'Структура и связность',
    got: structScore * 30,
    max: 30,
    note: notes.length ? notes.join('; ') : 'Длина предложений и связки в норме.',
  });

  if (lexicalVariety > 0 && lexicalVariety < 0.42 && words > 60) {
    flags.push('Низкое лексическое разнообразие — много повторов одних и тех же слов.');
  }
  if (item.type === 'write_email' && !/^(dear|hi|hello)/i.test(text.trim())) {
    flags.push('В письме нет обращения (Dear… / Hi…).');
  }
  if (item.type === 'write_email' && !/(regards|sincerely|best|thank you,)/i.test(text)) {
    flags.push('В письме нет завершающей формулы (Best regards, …).');
  }

  const score = breakdown.reduce((s, b) => s + b.got, 0) / 100;

  return {
    words,
    sentences,
    avgSentenceLen,
    lexicalVariety,
    connectorsUsed,
    coverage,
    score: Math.max(0, Math.min(1, score)),
    breakdown,
    flags,
  };
}

/* --------------------------------- grading -------------------------------- */

/** Ответы пользователя по одному заданию. */
export type Response =
  | { kind: 'blanks'; values: string[] }
  | { kind: 'mcq'; values: (number | null)[] }
  | { kind: 'order'; values: string[] }
  | { kind: 'text'; value: string; checklist: boolean[] };

export interface ItemResult {
  itemId: string;
  taskType: TaskType;
  score: number;
  max: number;
  answers: GradedAnswer[];
  writingReport?: WritingReport;
}

export function gradeItem(item: Item, res: Response, timeMs: number): ItemResult {
  switch (item.type) {
    case 'complete_words':
      return gradeCompleteWords(item, res, timeMs);
    case 'daily_reading':
    case 'academic_reading':
      return gradeReading(item, res, timeMs);
    case 'build_sentence':
      return gradeBuild(item, res, timeMs);
    case 'write_email':
    case 'write_discussion':
      return gradeWritingItem(item, res, timeMs);
  }
}

function gradeCompleteWords(item: CompleteWordsItem, res: Response, timeMs: number): ItemResult {
  const blanks = parseBlanks(item.text).filter((p) => p.kind === 'blank') as Extract<
    Piece,
    { kind: 'blank' }
  >[];
  const values = res.kind === 'blanks' ? res.values : [];
  const per = blanks.length ? timeMs / blanks.length : 0;

  const answers: GradedAnswer[] = blanks.map((b, i) => {
    const user = values[i] ?? '';
    const ok = normLetters(user) === normLetters(b.value);
    return {
      itemId: item.id,
      questionId: `${item.id}-b${i + 1}`,
      taskType: 'complete_words',
      userAnswer: user,
      correct: b.value,
      isCorrect: ok,
      timeMs: Math.round(per),
    };
  });

  return {
    itemId: item.id,
    taskType: 'complete_words',
    score: answers.filter((a) => a.isCorrect).length,
    max: blanks.length,
    answers,
  };
}

function gradeReading(item: ReadingItem, res: Response, timeMs: number): ItemResult {
  const values = res.kind === 'mcq' ? res.values : [];
  const per = item.questions.length ? timeMs / item.questions.length : 0;

  const answers: GradedAnswer[] = item.questions.map((q, i) => {
    const pick = values[i];
    const ok = pick === q.answer;
    return {
      itemId: item.id,
      questionId: q.id,
      taskType: item.type,
      userAnswer: pick === null || pick === undefined ? '—' : letter(pick),
      correct: letter(q.answer),
      isCorrect: ok,
      timeMs: Math.round(per),
      explain: q.explain,
    };
  });

  return {
    itemId: item.id,
    taskType: item.type,
    score: answers.filter((a) => a.isCorrect).length,
    max: item.questions.length,
    answers,
  };
}

function gradeBuild(item: BuildSentenceItem, res: Response, timeMs: number): ItemResult {
  const values = res.kind === 'order' ? res.values : [];
  const user = values.join(' ');
  const target = item.answer.join(' ');
  const accepted = [target, ...(item.alternates ?? [])].map(normSentence);
  const ok = accepted.includes(normSentence(user));

  const answer: GradedAnswer = {
    itemId: item.id,
    questionId: `${item.id}-q1`,
    taskType: 'build_sentence',
    userAnswer: user || '—',
    correct: target,
    isCorrect: ok,
    timeMs,
    explain: item.explain,
  };

  return { itemId: item.id, taskType: 'build_sentence', score: ok ? 1 : 0, max: 1, answers: [answer] };
}

function gradeWritingItem(item: WritingItem, res: Response, timeMs: number): ItemResult {
  const text = res.kind === 'text' ? res.value : '';
  const checked = res.kind === 'text' ? res.checklist : [];
  const report = gradeWriting(item, text);

  // Итог = 70% авто-метрики + 30% самопроверка по чек-листу.
  const checkRatio = item.checklist.length
    ? checked.filter(Boolean).length / item.checklist.length
    : 0;
  const combined = report.score * 0.7 + checkRatio * 0.3;

  const answer: GradedAnswer = {
    itemId: item.id,
    questionId: `${item.id}-q1`,
    taskType: item.type,
    userAnswer: text || '—',
    correct: `авто ${(report.score * 100).toFixed(0)}% · чек-лист ${(checkRatio * 100).toFixed(0)}%`,
    isCorrect: combined >= 0.7,
    timeMs,
    partial: combined,
  };

  return {
    itemId: item.id,
    taskType: item.type,
    score: combined,
    max: 1,
    answers: [answer],
    writingReport: report,
  };
}

export function letter(i: number): string {
  return ['A', 'B', 'C', 'D', 'E'][i] ?? '?';
}

export function fmtTime(ms: number): string {
  const s = Math.round(ms / 1000);
  const m = Math.floor(s / 60);
  const r = s % 60;
  if (m === 0) return `${r} с`;
  return `${m} мин ${String(r).padStart(2, '0')} с`;
}

export function fmtClock(ms: number): string {
  const s = Math.max(0, Math.round(ms / 1000));
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;
}
