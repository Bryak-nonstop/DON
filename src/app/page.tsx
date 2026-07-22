import Link from 'next/link';
import { summary, skillStats, weakQuestionIds } from '@/lib/db';
import { bankStats } from '@/data';
import { TASK_META } from '@/lib/types';
import { fmtTime } from '@/lib/grade';

export const dynamic = 'force-dynamic';

export default function Home() {
  const s = summary();
  const skills = skillStats();
  const bank = bankStats();
  const weak = weakQuestionIds(40);

  return (
    <div>
      <section className="mb-10">
        <p className="label-eyebrow">Reading &amp; Writing · формат с 21 января 2026</p>
        <h1 className="mt-2 max-w-2xl text-3xl font-semibold leading-tight tracking-tight">
          {s.attempts === 0
            ? 'Тренажёр собран. Осталось начать.'
            : `Пройдено ${s.questions} вопросов, точность ${s.accuracy.toFixed(0)}%.`}
        </h1>
        <p className="mt-3 max-w-xl text-[15px] leading-7 text-muted">
          {bank.items} заданий и {bank.questions} вопросов в базе — общие и академические. Разделы
          Speaking и Listening намеренно не включены: они требуют аудио.
        </p>
        <div className="mt-6 flex flex-wrap gap-2">
          <Link href="/practice" className="btn-primary">
            Тренировать тип заданий
          </Link>
          <Link href="/exam" className="btn-ghost">
            Пробный экзамен
          </Link>
          {weak.length > 0 && (
            <Link href="/practice/session?mode=weak" className="btn-ghost">
              Слабые места ({weak.length})
            </Link>
          )}
        </div>
      </section>

      {s.attempts > 0 && (
        <section className="mb-10 grid grid-cols-2 gap-3 sm:grid-cols-4">
          <Stat label="Попыток" value={String(s.attempts)} />
          <Stat label="Точность" value={`${s.accuracy.toFixed(0)}%`} />
          <Stat label="Лучший балл" value={s.bestScaled ? `≈ ${s.bestScaled}` : '—'} />
          <Stat label="Дней подряд" value={String(s.streak)} />
        </section>
      )}

      <section className="mb-10">
        <h2 className="mb-3 text-base font-semibold">Типы заданий</h2>
        <div className="grid gap-3 sm:grid-cols-2">
          {(Object.keys(TASK_META) as (keyof typeof TASK_META)[]).map((t) => {
            const meta = TASK_META[t];
            const stat = skills.find((x) => x.task_type === t);
            const inBank = bank.byType[t];
            return (
              <Link
                key={t}
                href={`/practice/session?type=${t}&count=4`}
                className="card group p-5 transition-colors hover:border-peri"
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="min-w-0">
                    <p className="label-eyebrow">
                      {meta.section === 'reading' ? 'Reading' : 'Writing'}
                    </p>
                    <p className="mt-0.5 font-medium">{meta.title}</p>
                  </div>
                  {stat && (
                    <span
                      className={`chip shrink-0 ${
                        stat.accuracy >= 80
                          ? 'bg-ok-soft text-ok'
                          : stat.accuracy >= 60
                            ? 'bg-peri-soft text-peri-deep'
                            : 'bg-bad-soft text-bad'
                      }`}
                    >
                      {stat.accuracy.toFixed(0)}%
                    </span>
                  )}
                </div>
                <p className="mt-2 text-sm leading-6 text-muted">{meta.blurb}</p>
                <div className="mt-3 flex items-center gap-3 border-t border-line pt-3 text-xs text-muted">
                  <span>{inBank?.items ?? 0} заданий</span>
                  <span>·</span>
                  <span>{inBank?.questions ?? 0} вопросов</span>
                  {stat && (
                    <>
                      <span>·</span>
                      <span>{(stat.avg_time_ms / 1000).toFixed(0)} с / вопрос</span>
                    </>
                  )}
                  <span className="ml-auto text-peri opacity-0 transition-opacity group-hover:opacity-100">
                    Начать →
                  </span>
                </div>
              </Link>
            );
          })}
        </div>
      </section>

      {s.attempts > 0 && (
        <section className="card p-5 text-sm">
          <p className="font-medium">Всего времени в тренажёре: {fmtTime(s.totalTimeMs)}</p>
          <p className="mt-1 text-muted">
            Балл 1–30 — грубый ориентир от процента верных ответов, а не официальная шкала ETS.
            Смотри на динамику, а не на абсолютное число.
          </p>
        </section>
      )}
    </div>
  );
}

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <div className="card p-4">
      <p className="font-mono text-2xl font-semibold tracking-tight">{value}</p>
      <p className="mt-0.5 text-xs text-muted">{label}</p>
    </div>
  );
}
