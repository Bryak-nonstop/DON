'use client';

import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import Link from 'next/link';
import type { Item, TaskType } from '@/lib/types';
import { TASK_META } from '@/lib/types';
import { gradeItem, fmtClock, fmtTime, type Response, type ItemResult } from '@/lib/grade';
import { questionCount } from '@/data';
import ItemView from './ItemView';

interface Props {
  items: Item[];
  label: string;
  mode: 'practice' | 'exam' | 'weak';
  section: 'reading' | 'writing' | 'mixed';
  taskType: TaskType | null;
  /** Лимит в миллисекундах. По истечении сессия сдаётся автоматически. */
  timeLimitMs?: number;
  /** Границы секций для пробника: индекс первого задания -> подпись. */
  markers?: Record<number, string>;
}

function emptyResponse(item: Item): Response {
  switch (item.type) {
    case 'complete_words':
      return { kind: 'blanks', values: [] };
    case 'daily_reading':
    case 'academic_reading':
      return { kind: 'mcq', values: item.questions.map(() => null) };
    case 'build_sentence':
      return { kind: 'order', values: [] };
    default:
      return { kind: 'text', value: '', checklist: item.checklist.map(() => false) };
  }
}

export default function SessionRunner({
  items,
  label,
  mode,
  section,
  taskType,
  timeLimitMs,
  markers,
}: Props) {
  const [idx, setIdx] = useState(0);
  const [responses, setResponses] = useState<Response[]>(() => items.map(emptyResponse));
  const [results, setResults] = useState<ItemResult[] | null>(null);
  const [saveState, setSaveState] = useState<'idle' | 'saving' | 'saved' | 'error'>('idle');
  const [now, setNow] = useState(Date.now());

  const startedAt = useRef(Date.now());
  const itemEnteredAt = useRef(Date.now());
  const itemTimes = useRef<number[]>(items.map(() => 0));
  const submitted = useRef(false);

  const total = items.length;
  const item = items[idx];
  const totalQuestions = useMemo(() => items.reduce((s, i) => s + questionCount(i), 0), [items]);

  /* --------------------------------- timer -------------------------------- */

  useEffect(() => {
    if (!timeLimitMs || results) return;
    const t = setInterval(() => setNow(Date.now()), 500);
    return () => clearInterval(t);
  }, [timeLimitMs, results]);

  const remaining = timeLimitMs ? timeLimitMs - (now - startedAt.current) : null;

  /* ------------------------------ time tracking --------------------------- */

  const stampTime = useCallback(() => {
    const t = Date.now();
    itemTimes.current[idx] += t - itemEnteredAt.current;
    itemEnteredAt.current = t;
  }, [idx]);

  const go = useCallback(
    (next: number) => {
      if (next < 0 || next >= total) return;
      stampTime();
      setIdx(next);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    },
    [stampTime, total]
  );

  /* -------------------------------- submit -------------------------------- */

  const submit = useCallback(() => {
    if (submitted.current) return;
    submitted.current = true;
    stampTime();

    const finishedAt = Date.now();
    const graded = items.map((it, i) => gradeItem(it, responses[i], itemTimes.current[i]));
    setResults(graded);
    window.scrollTo({ top: 0, behavior: 'smooth' });

    const score = graded.reduce((s, g) => s + g.score, 0);
    const max = graded.reduce((s, g) => s + g.max, 0);

    setSaveState('saving');
    fetch('/api/attempts', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        mode,
        label,
        section,
        task_type: taskType,
        started_at: startedAt.current,
        finished_at: finishedAt,
        score,
        max_score: max,
        answers: graded.flatMap((g) =>
          g.answers.map((a) => ({
            item_id: a.itemId,
            question_id: a.questionId,
            task_type: a.taskType,
            user_answer: a.userAnswer,
            correct: a.correct,
            is_correct: a.isCorrect ? 1 : 0,
            time_ms: a.timeMs,
          }))
        ),
      }),
    })
      .then((r) => setSaveState(r.ok ? 'saved' : 'error'))
      .catch(() => setSaveState('error'));
  }, [items, responses, stampTime, mode, label, section, taskType]);

  // Автосдача по истечении времени
  useEffect(() => {
    if (remaining !== null && remaining <= 0 && !results) submit();
  }, [remaining, results, submit]);

  /* ---------------------------- keyboard shortcuts ------------------------ */

  useEffect(() => {
    if (results) return;
    const onKey = (e: KeyboardEvent) => {
      const tag = (e.target as HTMLElement)?.tagName;
      const typing = tag === 'INPUT' || tag === 'TEXTAREA';
      if (typing && !(e.ctrlKey || e.metaKey)) return;
      if (e.key === 'ArrowRight' || ((e.ctrlKey || e.metaKey) && e.key === 'Enter')) {
        e.preventDefault();
        idx === total - 1 ? submit() : go(idx + 1);
      }
      if (e.key === 'ArrowLeft') {
        e.preventDefault();
        go(idx - 1);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [idx, total, go, submit, results]);

  /* -------------------------------- render -------------------------------- */

  if (results) {
    return (
      <Results
        items={items}
        results={results}
        responses={responses}
        label={label}
        totalQuestions={totalQuestions}
        durationMs={Date.now() - startedAt.current}
        saveState={saveState}
      />
    );
  }

  const setResponse = (r: Response) =>
    setResponses((prev) => prev.map((p, i) => (i === idx ? r : p)));

  const lowTime = remaining !== null && remaining < 60_000;

  return (
    <div>
      {/* Панель прогресса */}
      <div className="sticky top-14 z-10 -mx-5 mb-6 border-b border-line bg-paper/90 px-5 py-3 backdrop-blur">
        <div className="mb-2 flex items-center justify-between gap-4">
          <div className="min-w-0">
            <p className="label-eyebrow truncate">{label}</p>
            <p className="text-sm font-medium">
              Задание {idx + 1} из {total}
              {markers?.[idx] && <span className="ml-2 text-muted">· {markers[idx]}</span>}
            </p>
          </div>
          <div className="flex items-center gap-3">
            {remaining !== null && (
              <span
                className={`chip font-mono ${lowTime ? 'bg-bad-soft text-bad' : 'bg-peri-soft text-peri-deep'}`}
                role="timer"
                aria-live={lowTime ? 'assertive' : 'off'}
              >
                {fmtClock(remaining)}
              </span>
            )}
            <button className="btn-primary" onClick={submit}>
              Завершить
            </button>
          </div>
        </div>
        <div className="flex gap-1" role="progressbar" aria-valuenow={idx + 1} aria-valuemax={total}>
          {items.map((_, i) => (
            <button
              key={i}
              onClick={() => go(i)}
              aria-label={`Перейти к заданию ${i + 1}`}
              className={`h-1.5 flex-1 rounded-full transition-colors ${
                i === idx ? 'bg-peri' : i < idx ? 'bg-peri/35' : 'bg-line'
              }`}
            />
          ))}
        </div>
      </div>

      <ItemView item={item} response={responses[idx]} onChange={setResponse} />

      <div className="mt-8 flex items-center justify-between border-t border-line pt-5">
        <button className="btn-ghost" onClick={() => go(idx - 1)} disabled={idx === 0}>
          ← Назад
        </button>
        <span className="hidden text-xs text-muted sm:block">
          Стрелки ← → листают, Ctrl+Enter — дальше
        </span>
        {idx === total - 1 ? (
          <button className="btn-primary" onClick={submit}>
            Проверить ответы
          </button>
        ) : (
          <button className="btn-primary" onClick={() => go(idx + 1)}>
            Дальше →
          </button>
        )}
      </div>
    </div>
  );
}

/* -------------------------------- results --------------------------------- */

function Results({
  items,
  results,
  responses,
  label,
  totalQuestions,
  durationMs,
  saveState,
}: {
  items: Item[];
  results: ItemResult[];
  responses: Response[];
  label: string;
  totalQuestions: number;
  durationMs: number;
  saveState: string;
}) {
  const [open, setOpen] = useState<number | null>(null);

  const score = results.reduce((s, r) => s + r.score, 0);
  const max = results.reduce((s, r) => s + r.max, 0);
  const percent = max ? (score / max) * 100 : 0;
  const scaled = Math.max(1, Math.min(30, Math.round(percent * 0.3)));

  const byType = useMemo(() => {
    const m = new Map<TaskType, { score: number; max: number }>();
    for (const r of results) {
      const e = m.get(r.taskType) ?? { score: 0, max: 0 };
      e.score += r.score;
      e.max += r.max;
      m.set(r.taskType, e);
    }
    return [...m.entries()];
  }, [results]);

  return (
    <div>
      <div className="card mb-6 overflow-hidden">
        <div className="border-b border-line bg-peri-soft px-7 py-6">
          <p className="label-eyebrow">{label} · результат</p>
          <div className="mt-3 flex flex-wrap items-end gap-8">
            <div>
              <p className="font-mono text-5xl font-bold tracking-tight text-peri-deep">
                {percent.toFixed(0)}%
              </p>
              <p className="mt-1 text-xs text-muted">
                {score.toFixed(1)} из {max} баллов
              </p>
            </div>
            <div>
              <p className="font-mono text-3xl font-semibold">≈ {scaled}</p>
              <p className="mt-1 text-xs text-muted">ориентир по шкале 1–30</p>
            </div>
            <div>
              <p className="font-mono text-3xl font-semibold">{fmtTime(durationMs)}</p>
              <p className="mt-1 text-xs text-muted">
                {totalQuestions ? `${(durationMs / 1000 / totalQuestions).toFixed(0)} с / вопрос` : '—'}
              </p>
            </div>
          </div>
        </div>

        <div className="grid gap-4 p-7 sm:grid-cols-2">
          {byType.map(([t, v]) => (
            <div key={t}>
              <div className="mb-1.5 flex justify-between text-sm">
                <span className="font-medium">{TASK_META[t].title}</span>
                <span className="font-mono text-xs text-muted">
                  {v.score.toFixed(1)}/{v.max}
                </span>
              </div>
              <div className="h-2 overflow-hidden rounded-full bg-line">
                <div
                  className="h-full rounded-full bg-peri transition-all"
                  style={{ width: `${v.max ? (v.score / v.max) * 100 : 0}%` }}
                />
              </div>
            </div>
          ))}
        </div>

        <div className="flex items-center justify-between border-t border-line px-7 py-3 text-xs text-muted">
          <span>
            {saveState === 'saving' && 'Сохраняю в историю…'}
            {saveState === 'saved' && 'Сохранено в историю'}
            {saveState === 'error' && 'Не удалось сохранить попытку'}
          </span>
          <div className="flex gap-2">
            <Link href="/history" className="btn-quiet !py-1 !text-xs">
              История
            </Link>
            <Link href="/practice" className="btn-quiet !py-1 !text-xs">
              Ещё тренировка
            </Link>
          </div>
        </div>
      </div>

      <h2 className="mb-3 text-base font-semibold">Разбор</h2>
      <div className="space-y-2">
        {items.map((it, i) => {
          const r = results[i];
          const pct = r.max ? (r.score / r.max) * 100 : 0;
          const isOpen = open === i;
          return (
            <div key={it.id} className="card overflow-hidden">
              <button
                onClick={() => setOpen(isOpen ? null : i)}
                className="flex w-full items-center gap-4 px-5 py-4 text-left transition-colors hover:bg-peri-soft"
                aria-expanded={isOpen}
              >
                <span
                  className={`grid h-9 w-9 shrink-0 place-items-center rounded-full font-mono text-xs font-bold ${
                    pct >= 99
                      ? 'bg-ok-soft text-ok'
                      : pct >= 50
                        ? 'bg-peri-soft text-peri-deep'
                        : 'bg-bad-soft text-bad'
                  }`}
                >
                  {pct.toFixed(0)}
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block text-sm font-medium">
                    {TASK_META[r.taskType as TaskType].title}
                  </span>
                  <span className="block truncate text-xs text-muted">
                    {r.score.toFixed(1)} / {r.max} · {fmtTime(r.answers.reduce((s, a) => s + a.timeMs, 0))}
                  </span>
                </span>
                <span className="text-xs text-muted">{isOpen ? 'Свернуть' : 'Разбор'}</span>
              </button>
              {isOpen && (
                <div className="border-t border-line bg-paper p-5">
                  <ItemView item={it} response={responses[i]} onChange={() => {}} review={r} />
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
