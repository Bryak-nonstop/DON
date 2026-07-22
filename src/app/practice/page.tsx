import Link from 'next/link';
import { TASK_META, type TaskType } from '@/lib/types';
import { bankStats } from '@/data';
import { skillStats, weakQuestionIds } from '@/lib/db';

export const dynamic = 'force-dynamic';

const COUNTS = [2, 4, 6, 8];

export default function PracticePage() {
  const bank = bankStats();
  const skills = skillStats();
  const weak = weakQuestionIds(40);

  return (
    <div>
      <p className="label-eyebrow">Тренировка</p>
      <h1 className="mt-2 text-2xl font-semibold tracking-tight">Выбери тип и объём</h1>
      <p className="mt-2 max-w-xl text-sm leading-6 text-muted">
        Без таймера, с разбором после проверки. Набор каждый раз собирается заново, поэтому одни и
        те же задания не повторяются подряд.
      </p>

      {weak.length > 0 && (
        <Link
          href="/practice/session?mode=weak"
          className="card mt-6 flex items-center gap-4 border-peri p-5 transition-colors hover:bg-peri-soft"
        >
          <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-peri-soft font-mono text-sm font-bold text-peri-deep">
            {weak.length}
          </span>
          <span>
            <span className="block font-medium">Слабые места</span>
            <span className="block text-sm text-muted">
              Задания, где последний ответ был неверным. Самый полезный набор из всех.
            </span>
          </span>
          <span className="ml-auto text-sm text-peri">Начать →</span>
        </Link>
      )}

      <div className="mt-6 space-y-3">
        {(Object.keys(TASK_META) as TaskType[]).map((t) => {
          const meta = TASK_META[t];
          const stat = skills.find((x) => x.task_type === t);
          const available = bank.byType[t]?.items ?? 0;
          return (
            <div key={t} className="card p-5">
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-2">
                    <span className="chip bg-line/60 text-muted">
                      {meta.section === 'reading' ? 'Reading' : 'Writing'}
                    </span>
                    <p className="font-medium">{meta.title}</p>
                    {stat && (
                      <span className="text-xs text-muted">
                        · точность {stat.accuracy.toFixed(0)}% за {stat.total} вопр.
                      </span>
                    )}
                  </div>
                  <p className="mt-1.5 text-sm text-muted">{meta.blurb}</p>
                </div>
                <div className="flex items-center gap-1.5">
                  {COUNTS.filter((c) => c <= available).map((c) => (
                    <Link
                      key={c}
                      href={`/practice/session?type=${t}&count=${c}`}
                      className="btn-ghost !px-3 !py-1.5 !text-xs"
                    >
                      {c}
                    </Link>
                  ))}
                  <span className="ml-1 text-xs text-muted">заданий</span>
                </div>
              </div>

              <div className="mt-4 flex gap-2 border-t border-line pt-3">
                <Link
                  href={`/practice/session?type=${t}&count=4&register=general`}
                  className="btn-quiet !px-2.5 !py-1 !text-xs"
                >
                  Только general
                </Link>
                <Link
                  href={`/practice/session?type=${t}&count=4&register=academic`}
                  className="btn-quiet !px-2.5 !py-1 !text-xs"
                >
                  Только academic
                </Link>
                <Link
                  href={`/practice/session?type=${t}&count=4&timed=1`}
                  className="btn-quiet !px-2.5 !py-1 !text-xs"
                >
                  С таймером
                </Link>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
