'use client';

import { useMemo } from 'react';
import type { Item } from '@/lib/types';
import { parseBlanks, letter, type Response, type ItemResult } from '@/lib/grade';
import { seededShuffle, hashSeed } from '@/data';

interface Props {
  item: Item;
  response: Response;
  onChange: (r: Response) => void;
  /** В режиме разбора поля заблокированы и показаны правильные ответы. */
  review?: ItemResult | null;
}

export default function ItemView({ item, response, onChange, review }: Props) {
  switch (item.type) {
    case 'complete_words':
      return <CompleteWords item={item} response={response} onChange={onChange} review={review} />;
    case 'daily_reading':
    case 'academic_reading':
      return <Reading item={item} response={response} onChange={onChange} review={review} />;
    case 'build_sentence':
      return <BuildSentence item={item} response={response} onChange={onChange} review={review} />;
    case 'write_email':
    case 'write_discussion':
      return <Writing item={item} response={response} onChange={onChange} review={review} />;
  }
}

/* ---------------------------- Complete the Words -------------------------- */

function CompleteWords({ item, response, onChange, review }: Props & { item: Extract<Item, { type: 'complete_words' }> }) {
  const pieces = useMemo(() => parseBlanks(item.text), [item.text]);
  const values = response.kind === 'blanks' ? response.values : [];

  const set = (i: number, v: string) => {
    const next = [...values];
    next[i] = v;
    onChange({ kind: 'blanks', values: next });
  };

  return (
    <div>
      <Head eyebrow="Complete the Words" title={item.title} register={item.register} />
      <p className="mb-5 text-sm text-muted">
        Впиши недостающие буквы. Прочерки показывают, сколько букв пропущено.
      </p>
      <div className="card p-6 text-[15px] leading-[2.4]">
        {pieces.map((p, i) => {
          if (p.kind === 'text') return <span key={i}>{p.value}</span>;
          const ans = review?.answers[p.index];
          const state = review ? (ans?.isCorrect ? 'ok' : 'bad') : undefined;
          return (
            <span key={i} className="whitespace-nowrap">
              <input
                className="blank-input"
                data-state={state}
                style={{ width: `${Math.max(2.2, p.value.length * 0.85)}rem` }}
                value={values[p.index] ?? ''}
                onChange={(e) => set(p.index, e.target.value)}
                disabled={!!review}
                aria-label={`Пропуск ${p.index + 1}, ${p.value.length} букв`}
                maxLength={p.value.length + 2}
                autoComplete="off"
                spellCheck={false}
              />
              {review && !ans?.isCorrect && (
                <sup className="ml-0.5 font-mono text-[11px] font-bold text-ok">{p.value}</sup>
              )}
            </span>
          );
        })}
      </div>
    </div>
  );
}

/* -------------------------------- Reading --------------------------------- */

function Reading({ item, response, onChange, review }: Props & { item: Extract<Item, { type: 'daily_reading' | 'academic_reading' }> }) {
  const values = response.kind === 'mcq' ? response.values : [];
  const set = (i: number, v: number) => {
    const next = [...values];
    next[i] = v;
    onChange({ kind: 'mcq', values: next });
  };

  return (
    <div>
      <Head
        eyebrow={item.type === 'daily_reading' ? 'Read in Daily Life' : 'Read an Academic Passage'}
        title={item.title}
        register={item.register}
      />
      <Stimulus item={item} />

      <div className="mt-6 space-y-5">
        {item.questions.map((q, qi) => {
          const ans = review?.answers[qi];
          return (
            <div key={q.id} className="card p-5">
              <p className="mb-3 text-[15px] font-medium">
                <span className="mr-2 font-mono text-xs text-muted">{qi + 1}</span>
                {q.prompt}
              </p>
              <div className="space-y-1.5">
                {q.options.map((opt, oi) => {
                  const picked = values[qi] === oi;
                  const isRight = review && oi === q.answer;
                  const isWrongPick = review && picked && oi !== q.answer;
                  return (
                    <label
                      key={oi}
                      className={[
                        'flex cursor-pointer items-start gap-3 rounded-lg border px-3 py-2.5 text-sm transition-colors',
                        review ? 'cursor-default' : 'hover:bg-peri-soft',
                        isRight
                          ? 'border-ok bg-ok-soft'
                          : isWrongPick
                            ? 'border-bad bg-bad-soft'
                            : picked
                              ? 'border-peri bg-peri-soft'
                              : 'border-line bg-white',
                      ].join(' ')}
                    >
                      <input
                        type="radio"
                        name={q.id}
                        className="mt-1 accent-peri"
                        checked={picked}
                        onChange={() => set(qi, oi)}
                        disabled={!!review}
                      />
                      <span className="font-mono text-xs text-muted">{letter(oi)}</span>
                      <span className="flex-1">{opt}</span>
                    </label>
                  );
                })}
              </div>
              {review && (
                <Explain correct={!!ans?.isCorrect} text={q.explain} answer={letter(q.answer)} />
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}

function Stimulus({ item }: { item: Extract<Item, { type: 'daily_reading' | 'academic_reading' }> }) {
  const s = item.stimulus;

  if (s.kind === 'passage') {
    return (
      <article className="card p-7">
        <div className="space-y-4 text-[15px] leading-7">
          {s.body.split('\n\n').map((p, i) => (
            <p key={i}>{p}</p>
          ))}
        </div>
      </article>
    );
  }

  if (s.kind === 'notice') {
    return (
      <div className="mx-auto max-w-lg rounded-lg border-2 border-ink bg-white p-6 text-center">
        <p className="text-base font-bold">{s.heading}</p>
        {s.sub && <p className="mt-1 text-sm font-semibold">{s.sub}</p>}
        <p className="mt-4 text-left text-sm leading-6">{s.body}</p>
      </div>
    );
  }

  if (s.kind === 'email') {
    return (
      <div className="mx-auto max-w-2xl overflow-hidden rounded-lg border-2 border-peri-deep">
        <div className="space-y-1.5 bg-peri-deep p-3">
          <Row label="To:" value={s.to} />
          <Row label="From:" value={s.from} />
          {s.date && <Row label="Date:" value={s.date} />}
          <Row label="Subject:" value={s.subject} />
        </div>
        <div className="whitespace-pre-line bg-white p-5 text-sm leading-6">{s.body}</div>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-lg overflow-hidden rounded-2xl border-2 border-line bg-white">
      <div className="flex items-center gap-2 bg-peri px-4 py-2.5">
        <span className="grid h-7 w-7 place-items-center rounded-full bg-white/25 text-xs font-bold text-white">
          {s.author.charAt(0)}
        </span>
        <span className="text-sm font-semibold text-white">{s.author}</span>
      </div>
      <div className="space-y-3 p-5 text-sm leading-6">
        {s.body.split('\n\n').map((p, i) => (
          <p key={i}>{p}</p>
        ))}
      </div>
      <div className="flex justify-between border-t border-line px-5 py-2 text-xs text-muted">
        <span>Like</span>
        <span>Comment</span>
      </div>
    </div>
  );
}

function Row({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-center gap-2">
      <span className="w-16 shrink-0 rounded bg-white px-2 py-1 text-xs font-semibold">{label}</span>
      <span className="flex-1 rounded bg-white px-2 py-1 text-xs">{value}</span>
    </div>
  );
}

/* ----------------------------- Build a Sentence --------------------------- */

function BuildSentence({ item, response, onChange, review }: Props & { item: Extract<Item, { type: 'build_sentence' }> }) {
  const placed = response.kind === 'order' ? response.values : [];

  // Пул перемешан детерминированно, чтобы порядок не менялся при ре-рендере.
  const pool = useMemo(() => seededShuffle(item.answer, hashSeed(item.id)), [item.id, item.answer]);

  const remaining = useMemo(() => {
    const used = new Map<string, number>();
    for (const w of placed) used.set(w, (used.get(w) ?? 0) + 1);
    const out: string[] = [];
    for (const w of pool) {
      const n = used.get(w) ?? 0;
      if (n > 0) used.set(w, n - 1);
      else out.push(w);
    }
    return out;
  }, [pool, placed]);

  const push = (w: string) => onChange({ kind: 'order', values: [...placed, w] });
  const removeAt = (i: number) => onChange({ kind: 'order', values: placed.filter((_, j) => j !== i) });

  return (
    <div>
      <Head eyebrow="Build a Sentence" title="Собери предложение" register={item.register} />
      <div className="card p-6">
        <p className="mb-5 rounded-lg bg-peri-soft px-4 py-3 text-sm italic">{item.context}</p>

        <div className="mb-6 flex flex-wrap items-center gap-2 text-[15px]">
          {item.prefix && <span className="font-medium">{item.prefix}</span>}
          <span className="flex min-h-[42px] flex-1 flex-wrap items-center gap-1.5 rounded-lg border-2 border-dashed border-line px-2 py-1.5">
            {placed.length === 0 && (
              <span className="px-1 text-sm text-muted">Нажимай на слова ниже…</span>
            )}
            {placed.map((w, i) => (
              <button
                key={`${w}-${i}`}
                onClick={() => !review && removeAt(i)}
                disabled={!!review}
                className="rounded-md border border-peri bg-peri-soft px-2.5 py-1 text-sm font-medium transition-colors hover:bg-white disabled:hover:bg-peri-soft"
                title={review ? undefined : 'Убрать'}
              >
                {w}
              </button>
            ))}
          </span>
          {item.suffix && <span className="font-medium">{item.suffix}</span>}
        </div>

        {!review && (
          <div className="flex flex-wrap gap-2 border-t border-line pt-5">
            {remaining.map((w, i) => (
              <button
                key={`${w}-${i}`}
                onClick={() => push(w)}
                className="rounded-md border border-line bg-white px-3 py-1.5 text-sm transition-colors hover:border-peri hover:bg-peri-soft"
              >
                {w}
              </button>
            ))}
            {remaining.length === 0 && (
              <span className="text-sm text-muted">Все блоки использованы.</span>
            )}
          </div>
        )}

        {review && (
          <Explain
            correct={!!review.answers[0]?.isCorrect}
            text={item.explain}
            answer={`${item.prefix} ${item.answer.join(' ')}${item.suffix}`.trim()}
          />
        )}
      </div>
    </div>
  );
}

/* --------------------------------- Writing -------------------------------- */

function Writing({ item, response, onChange, review }: Props & { item: Extract<Item, { type: 'write_email' | 'write_discussion' }> }) {
  const text = response.kind === 'text' ? response.value : '';
  const checklist = response.kind === 'text' ? response.checklist : [];
  const words = text.trim() ? text.trim().split(/\s+/).length : 0;

  const setText = (v: string) => onChange({ kind: 'text', value: v, checklist });
  const toggle = (i: number) => {
    const next = [...checklist];
    next[i] = !next[i];
    onChange({ kind: 'text', value: text, checklist: next });
  };

  return (
    <div>
      <Head
        eyebrow={item.type === 'write_email' ? 'Write an Email' : 'Write for an Academic Discussion'}
        title={item.type === 'write_email' ? item.subject : item.course}
        register={item.register}
      />

      {item.type === 'write_email' ? (
        <div className="card space-y-4 p-6">
          <p className="text-[15px] leading-7">{item.scenario}</p>
          <div>
            <p className="mb-2 text-sm font-medium">В письме сделай следующее:</p>
            <ul className="space-y-1">
              {item.bullets.map((b, i) => (
                <li key={i} className="flex gap-2 text-sm">
                  <span className="text-peri">•</span>
                  <span>{b}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="rounded-lg bg-peri-soft px-4 py-3 text-sm">
            <p>
              <span className="font-semibold">To: </span>
              {item.to}
            </p>
            <p>
              <span className="font-semibold">Subject: </span>
              {item.subject}
            </p>
          </div>
        </div>
      ) : (
        <div className="space-y-3">
          <div className="card p-6">
            <p className="label-eyebrow mb-2">{item.professor}</p>
            <p className="text-[15px] leading-7">{item.question}</p>
          </div>
          {item.posts.map((p) => (
            <div key={p.author} className="card flex gap-4 border-l-4 border-l-peri p-5">
              <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-peri-soft text-sm font-bold text-peri-deep">
                {p.author.charAt(0)}
              </span>
              <div>
                <p className="mb-1 text-sm font-semibold">{p.author}</p>
                <p className="text-sm leading-6">{p.text}</p>
              </div>
            </div>
          ))}
        </div>
      )}

      <div className="mt-4">
        <div className="mb-2 flex items-center justify-between">
          <label htmlFor="essay" className="text-sm font-medium">
            Твой ответ
          </label>
          <span
            className={`font-mono text-xs ${words >= item.minWords ? 'text-ok' : 'text-muted'}`}
          >
            {words} / {item.minWords} слов
          </span>
        </div>
        <textarea
          id="essay"
          value={text}
          onChange={(e) => setText(e.target.value)}
          disabled={!!review}
          rows={12}
          spellCheck={false}
          placeholder="Пиши по-английски. Проверка орфографии выключена — как на экзамене."
          className="field resize-y font-[15px] leading-7 disabled:bg-paper"
        />
      </div>

      <div className="card mt-4 p-5">
        <p className="mb-1 text-sm font-semibold">Самопроверка</p>
        <p className="mb-3 text-xs text-muted">
          Отметь то, что реально сделал. Это 30% балла за задание — врать себе бессмысленно.
        </p>
        <div className="space-y-2">
          {item.checklist.map((c, i) => (
            <label key={i} className="flex cursor-pointer items-start gap-2.5 text-sm">
              <input
                type="checkbox"
                className="mt-0.5 accent-peri"
                checked={!!checklist[i]}
                onChange={() => toggle(i)}
                disabled={!!review}
              />
              <span>{c}</span>
            </label>
          ))}
        </div>
      </div>

      {review?.writingReport && <WritingFeedback report={review.writingReport} />}
    </div>
  );
}

function WritingFeedback({ report }: { report: NonNullable<ItemResult['writingReport']> }) {
  return (
    <div className="card mt-4 overflow-hidden">
      <div className="border-b border-line bg-peri-soft px-5 py-3">
        <p className="text-sm font-semibold">Авто-разбор</p>
        <p className="text-xs text-muted">
          Машина считает объём, структуру и покрытие пунктов. Качество аргумента она не оценивает.
        </p>
      </div>
      <div className="space-y-3 p-5">
        {report.breakdown.map((b) => (
          <div key={b.label}>
            <div className="mb-1 flex justify-between text-sm">
              <span className="font-medium">{b.label}</span>
              <span className="font-mono text-xs text-muted">
                {b.got.toFixed(0)} / {b.max}
              </span>
            </div>
            <div className="h-1.5 overflow-hidden rounded-full bg-line">
              <div className="h-full rounded-full bg-peri" style={{ width: `${(b.got / b.max) * 100}%` }} />
            </div>
            <p className="mt-1 text-xs text-muted">{b.note}</p>
          </div>
        ))}

        <div className="grid grid-cols-2 gap-3 border-t border-line pt-3 sm:grid-cols-4">
          <Metric label="Слов" value={String(report.words)} />
          <Metric label="Предложений" value={String(report.sentences)} />
          <Metric label="Слов / предл." value={report.avgSentenceLen.toFixed(1)} />
          <Metric label="Разнообразие" value={`${(report.lexicalVariety * 100).toFixed(0)}%`} />
        </div>

        {report.connectorsUsed.length > 0 && (
          <div className="border-t border-line pt-3">
            <p className="mb-1.5 text-xs font-medium text-muted">Найденные связки</p>
            <div className="flex flex-wrap gap-1.5">
              {report.connectorsUsed.map((c) => (
                <span key={c} className="chip bg-ok-soft text-ok">
                  {c}
                </span>
              ))}
            </div>
          </div>
        )}

        {report.flags.length > 0 && (
          <div className="border-t border-line pt-3">
            <p className="mb-1.5 text-xs font-medium text-muted">На что посмотреть</p>
            <ul className="space-y-1">
              {report.flags.map((f, i) => (
                <li key={i} className="flex gap-2 text-sm">
                  <span className="text-warn">▲</span>
                  <span>{f}</span>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </div>
  );
}

function Metric({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <p className="font-mono text-base font-semibold">{value}</p>
      <p className="text-[11px] text-muted">{label}</p>
    </div>
  );
}

/* --------------------------------- shared --------------------------------- */

function Head({ eyebrow, title, register }: { eyebrow: string; title: string; register: string }) {
  return (
    <div className="mb-4 flex items-start justify-between gap-4">
      <div>
        <p className="label-eyebrow">{eyebrow}</p>
        <h2 className="mt-0.5 text-lg font-semibold tracking-tight">{title}</h2>
      </div>
      <span
        className={`chip shrink-0 ${register === 'academic' ? 'bg-peri-soft text-peri-deep' : 'bg-line/60 text-muted'}`}
      >
        {register === 'academic' ? 'academic' : 'general'}
      </span>
    </div>
  );
}

function Explain({ correct, text, answer }: { correct: boolean; text: string; answer: string }) {
  return (
    <div className={`mt-3 rounded-lg p-3 text-sm ${correct ? 'bg-ok-soft' : 'bg-bad-soft'}`}>
      <p className={`mb-1 text-xs font-semibold ${correct ? 'text-ok' : 'text-bad'}`}>
        {correct ? 'Верно' : `Правильный ответ: ${answer}`}
      </p>
      <p className="leading-6 text-ink">{text}</p>
    </div>
  );
}
