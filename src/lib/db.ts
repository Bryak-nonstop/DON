import Database from 'better-sqlite3';
import path from 'node:path';
import fs from 'node:fs';

/**
 * SQLite via better-sqlite3.
 *
 * Почему именно она:
 *  - нулевая настройка: база — один файл, не нужен отдельный сервер;
 *  - синхронный драйвер => в server actions / route handlers нет накладных
 *    расходов на пул соединений;
 *  - WAL-режим даёт параллельное чтение во время записи.
 * Если однажды понадобится многопользовательский режим — схема ниже
 * переносится на Postgres почти без изменений (только AUTOINCREMENT -> SERIAL).
 */

const DB_DIR = path.join(process.cwd(), 'data');
const DB_PATH = path.join(DB_DIR, 'toefl.db');

let _db: Database.Database | null = null;

function init(db: Database.Database) {
  db.pragma('journal_mode = WAL');
  db.pragma('foreign_keys = ON');

  db.exec(`
    CREATE TABLE IF NOT EXISTS attempts (
      id           INTEGER PRIMARY KEY AUTOINCREMENT,
      mode         TEXT    NOT NULL,           -- 'practice' | 'exam' | 'weak'
      label        TEXT    NOT NULL,           -- человекочитаемое имя набора
      section      TEXT    NOT NULL,           -- 'reading' | 'writing' | 'mixed'
      task_type    TEXT,                       -- NULL для смешанных наборов
      started_at   INTEGER NOT NULL,
      finished_at  INTEGER NOT NULL,
      duration_ms  INTEGER NOT NULL,
      score        REAL    NOT NULL,
      max_score    REAL    NOT NULL,
      percent      REAL    NOT NULL,
      scaled       INTEGER                     -- прикидка балла TOEFL 1-30
    );

    CREATE TABLE IF NOT EXISTS answers (
      id          INTEGER PRIMARY KEY AUTOINCREMENT,
      attempt_id  INTEGER NOT NULL REFERENCES attempts(id) ON DELETE CASCADE,
      item_id     TEXT    NOT NULL,            -- id задания из банка
      question_id TEXT    NOT NULL,            -- id конкретного вопроса
      task_type   TEXT    NOT NULL,
      user_answer TEXT    NOT NULL,
      correct     TEXT    NOT NULL,
      is_correct  INTEGER NOT NULL,            -- 0/1
      time_ms     INTEGER NOT NULL DEFAULT 0
    );

    CREATE INDEX IF NOT EXISTS idx_answers_attempt  ON answers(attempt_id);
    CREATE INDEX IF NOT EXISTS idx_answers_question ON answers(question_id);
    CREATE INDEX IF NOT EXISTS idx_answers_wrong    ON answers(is_correct, task_type);
    CREATE INDEX IF NOT EXISTS idx_attempts_time    ON attempts(finished_at DESC);
  `);
}

export function getDb(): Database.Database {
  if (_db) return _db;
  fs.mkdirSync(DB_DIR, { recursive: true });
  _db = new Database(DB_PATH);
  init(_db);
  return _db;
}

/* ---------------------------------- types --------------------------------- */

export interface AnswerRow {
  item_id: string;
  question_id: string;
  task_type: string;
  user_answer: string;
  correct: string;
  is_correct: number;
  time_ms: number;
}

export interface AttemptInput {
  mode: string;
  label: string;
  section: string;
  task_type: string | null;
  started_at: number;
  finished_at: number;
  score: number;
  max_score: number;
  answers: AnswerRow[];
}

export interface AttemptRow {
  id: number;
  mode: string;
  label: string;
  section: string;
  task_type: string | null;
  started_at: number;
  finished_at: number;
  duration_ms: number;
  score: number;
  max_score: number;
  percent: number;
  scaled: number | null;
}

/* --------------------------------- writes --------------------------------- */

export function saveAttempt(input: AttemptInput): number {
  const db = getDb();
  const duration = Math.max(0, input.finished_at - input.started_at);
  const percent = input.max_score > 0 ? (input.score / input.max_score) * 100 : 0;
  const scaled = toScaled(percent);

  const tx = db.transaction(() => {
    const res = db
      .prepare(
        `INSERT INTO attempts
         (mode, label, section, task_type, started_at, finished_at, duration_ms, score, max_score, percent, scaled)
         VALUES (@mode, @label, @section, @task_type, @started_at, @finished_at, @duration_ms, @score, @max_score, @percent, @scaled)`
      )
      .run({
        mode: input.mode,
        label: input.label,
        section: input.section,
        task_type: input.task_type,
        started_at: input.started_at,
        finished_at: input.finished_at,
        duration_ms: duration,
        score: input.score,
        max_score: input.max_score,
        percent,
        scaled,
      });

    const attemptId = Number(res.lastInsertRowid);
    const ins = db.prepare(
      `INSERT INTO answers
       (attempt_id, item_id, question_id, task_type, user_answer, correct, is_correct, time_ms)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?)`
    );
    for (const a of input.answers) {
      ins.run(
        attemptId,
        a.item_id,
        a.question_id,
        a.task_type,
        a.user_answer,
        a.correct,
        a.is_correct,
        a.time_ms
      );
    }
    return attemptId;
  });

  return tx();
}

export function deleteAttempt(id: number) {
  getDb().prepare('DELETE FROM attempts WHERE id = ?').run(id);
}

export function resetAll() {
  const db = getDb();
  db.exec('DELETE FROM answers; DELETE FROM attempts;');
}

/* --------------------------------- reads ---------------------------------- */

export function listAttempts(limit = 100): AttemptRow[] {
  return getDb()
    .prepare('SELECT * FROM attempts ORDER BY finished_at DESC LIMIT ?')
    .all(limit) as AttemptRow[];
}

export function getAttempt(id: number) {
  const db = getDb();
  const attempt = db.prepare('SELECT * FROM attempts WHERE id = ?').get(id) as AttemptRow | undefined;
  if (!attempt) return null;
  const answers = db
    .prepare('SELECT * FROM answers WHERE attempt_id = ? ORDER BY id')
    .all(id) as AnswerRow[];
  return { attempt, answers };
}

export interface SkillStat {
  task_type: string;
  total: number;
  correct: number;
  accuracy: number;
  avg_time_ms: number;
}

export function skillStats(): SkillStat[] {
  const rows = getDb()
    .prepare(
      `SELECT task_type,
              COUNT(*)                      AS total,
              SUM(is_correct)               AS correct,
              CAST(AVG(time_ms) AS INTEGER) AS avg_time_ms
       FROM answers
       GROUP BY task_type
       ORDER BY total DESC`
    )
    .all() as { task_type: string; total: number; correct: number; avg_time_ms: number }[];

  return rows.map((r) => ({
    ...r,
    correct: r.correct ?? 0,
    accuracy: r.total ? ((r.correct ?? 0) / r.total) * 100 : 0,
  }));
}

export interface Summary {
  attempts: number;
  questions: number;
  accuracy: number;
  totalTimeMs: number;
  streak: number;
  bestScaled: number | null;
}

export function summary(): Summary {
  const db = getDb();
  const a = db
    .prepare(
      `SELECT COUNT(*) AS attempts,
              COALESCE(SUM(duration_ms), 0) AS totalTimeMs,
              MAX(scaled) AS bestScaled
       FROM attempts`
    )
    .get() as { attempts: number; totalTimeMs: number; bestScaled: number | null };

  const q = db
    .prepare('SELECT COUNT(*) AS total, COALESCE(SUM(is_correct), 0) AS correct FROM answers')
    .get() as { total: number; correct: number };

  const days = db
    .prepare(
      `SELECT DISTINCT date(finished_at / 1000, 'unixepoch', 'localtime') AS d
       FROM attempts ORDER BY d DESC`
    )
    .all() as { d: string }[];

  return {
    attempts: a.attempts,
    questions: q.total,
    accuracy: q.total ? (q.correct / q.total) * 100 : 0,
    totalTimeMs: a.totalTimeMs,
    bestScaled: a.bestScaled,
    streak: computeStreak(days.map((x) => x.d)),
  };
}

/** id вопросов, где последняя попытка была неверной — топливо для «Слабых мест». */
export function weakQuestionIds(limit = 40): string[] {
  const rows = getDb()
    .prepare(
      `SELECT question_id, is_correct FROM answers a
       WHERE a.id = (SELECT MAX(b.id) FROM answers b WHERE b.question_id = a.question_id)
         AND a.is_correct = 0
       ORDER BY a.id DESC
       LIMIT ?`
    )
    .all(limit) as { question_id: string }[];
  return rows.map((r) => r.question_id);
}

/* -------------------------------- helpers --------------------------------- */

/** Грубый перевод процента в шкалу TOEFL-секции 1–30. Ориентир, не официальный балл. */
export function toScaled(percent: number): number {
  if (percent <= 0) return 1;
  return Math.max(1, Math.min(30, Math.round(percent * 0.3)));
}

function computeStreak(daysDesc: string[]): number {
  if (daysDesc.length === 0) return 0;
  const dayMs = 86_400_000;
  const key = (d: Date) =>
    `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;

  const set = new Set(daysDesc);
  const today = new Date();
  let cursor = new Date(today);
  if (!set.has(key(cursor))) {
    cursor = new Date(today.getTime() - dayMs);
    if (!set.has(key(cursor))) return 0;
  }
  let streak = 0;
  while (set.has(key(cursor))) {
    streak++;
    cursor = new Date(cursor.getTime() - dayMs);
  }
  return streak;
}
