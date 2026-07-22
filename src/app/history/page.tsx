import Link from 'next/link';
import { listAttempts, skillStats, summary } from '@/lib/db';
import { TASK_META, type TaskType } from '@/lib/types';
import { fmtTime } from '@/lib/grade';

export const dynamic = 'force-dynamic';

export default function HistoryPage() {
  const attempts = listAttempts(100);
  const skills = skillStats();
  const s = summary();

  if (attempts.length === 0) {
    return (
      <div className="card mx-auto max-w-md p-8 text-center">
        <p className="text-sm leading-6">
          История пуста. Пройди любой набор — попытка запишется автоматически.
        </p>
        <Link href="/practice" className="btn-primary mt-5">
          Начать тренировку
        </Link>
      </div>
    );
  }

  const chart = [...attempts].reverse().slice(-30);

  return (
    <div>
      <p className="label-eyebrow">История</p>
      <h1 className="mt-2 text-2xl font-semibold tracking-tight">
        {attempts.length} попыток, {s.questions} вопросов
      </h1>

      <section className="card mt-6 p-6">
        <div className="mb-4 flex items-baseline justify-between">
          <h2 className="text-sm font-semibold">Точность по попыткам</h2>
          <span className="text-xs text-muted">последние {chart.length}</span>
        </div>
        <div className="flex h-32 items-end gap-1" role="img" aria-label="График точности">
          {chart.map((a) => (
            <div
              key={a.id}
              className="group relative flex-1 rounded-t bg-peri/70 transition-colors hover:bg-peri"
              style={{ height: `${Math.max(3, a.percent)}%` }}
              title={`${a.label} — ${a.percent.toFixed(0)}%`}
            >
              <span className="pointer-events-none absolute -top-6 left-1/2 hidden -translate-x-1/2 whitespace-nowrap rounded bg-ink px-1.5 py-0.5 font-mono text-[10px] text-white group-hover:block">
                {a.percent.toFixed(0)}%
              </span>
            </div>
          ))}
        </div>
        <div className="mt-2 flex justify-between border-t border-line pt-2 text-xs text-muted">
          <span>раньше</span>
          <span>средняя точность {s.accuracy.toFixed(0)}%</span>
          <span>сейчас</span>
        </div>
      </section>

      <section className="mt-6">
        <h2 className="mb-3 text-sm font-semibold">По типам заданий</h2>
        <div className="card divide-y divide-line">
          {skills.map((k) => {
            const meta = TASK_META[k.task_type as TaskType];
            if (!meta) return null;
            return (
              <div key={k.task_type} className="flex items-center gap-4 px-5 py-3.5">
                <div className="min-w-0 flex-1">
                  <p className="text-sm font-medium">{meta.title}</p>
                  <p className="text-xs text-muted">
                    {k.correct} из {k.total} · {(k.avg_time_ms / 1000).toFixed(0)} с на вопрос
                  </p>
                </div>
                <div className="hidden h-2 w-40 overflow-hidden rounded-full bg-line sm:block">
                  <div
                    className={`h-full rounded-full ${
                      k.accuracy >= 80 ? 'bg-ok' : k.accuracy >= 60 ? 'bg-peri' : 'bg-bad'
                    }`}
                    style={{ width: `${k.accuracy}%` }}
                  />
                </div>
                <span className="w-12 shrink-0 text-right font-mono text-sm">
                  {k.accuracy.toFixed(0)}%
                </span>
                <Link
                  href={`/practice/session?type=${k.task_type}&count=4`}
                  className="btn-quiet !px-2 !py-1 !text-xs"
                >
                  Ещё
                </Link>
              </div>
            );
          })}
        </div>
      </section>

      <section className="mt-6">
        <h2 className="mb-3 text-sm font-semibold">Все попытки</h2>
        <div className="card divide-y divide-line">
          {attempts.map((a) => (
            <div key={a.id} className="flex items-center gap-4 px-5 py-3.5">
              <span
                className={`grid h-9 w-9 shrink-0 place-items-center rounded-full font-mono text-xs font-bold ${
                  a.percent >= 80
                    ? 'bg-ok-soft text-ok'
                    : a.percent >= 60
                      ? 'bg-peri-soft text-peri-deep'
                      : 'bg-bad-soft text-bad'
                }`}
              >
                {a.percent.toFixed(0)}
              </span>
              <div className="min-w-0 flex-1">
                <p className="truncate text-sm font-medium">{a.label}</p>
                <p className="text-xs text-muted">
                  {new Date(a.finished_at).toLocaleString('ru-RU', {
                    day: 'numeric',
                    month: 'short',
                    hour: '2-digit',
                    minute: '2-digit',
                  })}{' '}
                  · {fmtTime(a.duration_ms)} · {a.score.toFixed(1)}/{a.max_score}
                </p>
              </div>
              {a.mode === 'exam' && <span className="chip bg-peri-soft text-peri-deep">пробник</span>}
              {a.mode === 'weak' && <span className="chip bg-line/60 text-muted">слабые места</span>}
              {a.scaled !== null && (
                <span className="hidden font-mono text-sm text-muted sm:block">≈ {a.scaled}</span>
              )}
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
