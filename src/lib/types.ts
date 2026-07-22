/** Общие типы банка заданий. */

export type Register = 'general' | 'academic';

export type TaskType =
  | 'complete_words'
  | 'daily_reading'
  | 'academic_reading'
  | 'build_sentence'
  | 'write_email'
  | 'write_discussion';

export type Section = 'reading' | 'writing';

export const TASK_META: Record<
  TaskType,
  { title: string; section: Section; blurb: string; secondsPerQuestion: number }
> = {
  complete_words: {
    title: 'Complete the Words',
    section: 'reading',
    blurb: 'Восстановить пропущенные буквы в связном абзаце.',
    secondsPerQuestion: 20,
  },
  daily_reading: {
    title: 'Read in Daily Life',
    section: 'reading',
    blurb: 'Объявления, письма, посты — бытовые тексты и вопросы к ним.',
    secondsPerQuestion: 45,
  },
  academic_reading: {
    title: 'Read an Academic Passage',
    section: 'reading',
    blurb: 'Академический текст: главная мысль, лексика, вывод, EXCEPT.',
    secondsPerQuestion: 60,
  },
  build_sentence: {
    title: 'Build a Sentence',
    section: 'writing',
    blurb: 'Собрать грамматически верное предложение из блоков.',
    secondsPerQuestion: 40,
  },
  write_email: {
    title: 'Write an Email',
    section: 'writing',
    blurb: 'Письмо по трём заданным пунктам за 7 минут.',
    secondsPerQuestion: 420,
  },
  write_discussion: {
    title: 'Write for an Academic Discussion',
    section: 'writing',
    blurb: 'Пост в учебную дискуссию: мнение + аргумент, 10 минут.',
    secondsPerQuestion: 600,
  },
};

/* --------------------------- Complete the Words --------------------------- */
/**
 * `text` содержит маркеры вида {{ght}} — то, что нужно вписать.
 * Отображается как видимая часть слова + прочерки по числу букв.
 */
export interface CompleteWordsItem {
  id: string;
  type: 'complete_words';
  register: Register;
  title: string;
  text: string;
}

/* ------------------------------ Reading MCQ ------------------------------- */

export interface McqQuestion {
  id: string;
  prompt: string;
  options: string[];
  answer: number;
  explain: string;
}

export interface ReadingItem {
  id: string;
  type: 'daily_reading' | 'academic_reading';
  register: Register;
  title: string;
  /** Как рисовать стимул. */
  stimulus:
    | { kind: 'notice'; heading: string; sub?: string; body: string }
    | { kind: 'email'; to: string; from: string; date?: string; subject: string; body: string }
    | { kind: 'post'; author: string; body: string }
    | { kind: 'passage'; body: string };
  questions: McqQuestion[];
}

/* ----------------------------- Build a Sentence --------------------------- */

export interface BuildSentenceItem {
  id: string;
  type: 'build_sentence';
  register: Register;
  /** Реплика собеседника — контекст. */
  context: string;
  /** Фиксированный текст до/после слота. */
  prefix: string;
  suffix: string;
  /** Правильный порядок блоков. */
  answer: string[];
  /** Дополнительные принимаемые варианты (полная строка ответа). */
  alternates?: string[];
  explain: string;
}

/* --------------------------------- Writing -------------------------------- */

export interface WriteEmailItem {
  id: string;
  type: 'write_email';
  register: Register;
  scenario: string;
  bullets: string[];
  to: string;
  subject: string;
  minWords: number;
  /** Слова-подсказки: покрытие пунктов задания. */
  coverage: { label: string; keywords: string[] }[];
  checklist: string[];
}

export interface DiscussionPost {
  author: string;
  role: string;
  text: string;
}

export interface WriteDiscussionItem {
  id: string;
  type: 'write_discussion';
  register: Register;
  course: string;
  professor: string;
  question: string;
  posts: DiscussionPost[];
  minWords: number;
  coverage: { label: string; keywords: string[] }[];
  checklist: string[];
}

export type Item =
  | CompleteWordsItem
  | ReadingItem
  | BuildSentenceItem
  | WriteEmailItem
  | WriteDiscussionItem;

export type WritingItem = WriteEmailItem | WriteDiscussionItem;

/* ----------------------------- Session runtime ---------------------------- */

/** Единица проверки — один «вопрос» внутри задания. */
export interface GradedAnswer {
  itemId: string;
  questionId: string;
  taskType: TaskType;
  userAnswer: string;
  correct: string;
  isCorrect: boolean;
  timeMs: number;
  /** Для письменных заданий — дробный балл 0..1. */
  partial?: number;
  explain?: string;
}
