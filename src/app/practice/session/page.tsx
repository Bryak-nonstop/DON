import Link from 'next/link';
import SessionRunner from '@/components/SessionRunner';
import { buildDrill, buildWeakSet, questionCount } from '@/data';
import { weakQuestionIds } from '@/lib/db';
import { TASK_META, type TaskType, type Register } from '@/lib/types';

export const dynamic = 'force-dynamic';

const VALID_TYPES = Object.keys(TASK_META) as TaskType[];

export default function SessionPage({
  searchParams,
}: {
  searchParams: { type?: string; count?: string; register?: string; mode?: string; timed?: string };
}) {
  /* --------------------------- режим «слабые места» ------------------------ */
  if (searchParams.mode === 'weak') {
    const ids = weakQuestionIds(40);
    const items = buildWeakSet(ids, 8);
    if (items.length === 0) return <Empty message="Нерешённых ошибок нет. Пройди пару наборов — они появятся." />;
    return (
      <SessionRunner
        items={items}
        label="Слабые места"
        mode="weak"
        section="mixed"
        taskType={null}
      />
    );
  }

  /* ------------------------------ обычный дрилл --------------------------- */
  const type = searchParams.type as TaskType | undefined;
  if (!type || !VALID_TYPES.includes(type)) {
    return <Empty message="Неизвестный тип задания. Выбери его на странице тренировки." />;
  }

  const count = clamp(Number(searchParams.count) || 4, 1, 12);
  const register =
    searchParams.register === 'general' || searchParams.register === 'academic'
      ? (searchParams.register as Register)
      : undefined;

  // Новый seed на каждый заход — набор не повторяется.
  const items = buildDrill({ type, register, count, seed: (Date.now() ^ 0x9e3779b9) >>> 0 });

  if (items.length === 0) {
    return <Empty message="В базе нет заданий с такими параметрами. Попробуй убрать фильтр по регистру." />;
  }

  const meta = TASK_META[type];
  const timed = searchParams.timed === '1';
  const limit = timed
    ? items.reduce((s, i) => s + questionCount(i) * meta.secondsPerQuestion, 0) * 1000
    : undefined;

  const label = [
    meta.title,
    register ? `· ${register}` : '',
    timed ? '· на время' : '',
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <SessionRunner
      items={items}
      label={label}
      mode="practice"
      section={meta.section}
      taskType={type}
      timeLimitMs={limit}
    />
  );
}

function clamp(n: number, lo: number, hi: number) {
  return Math.max(lo, Math.min(hi, n));
}

function Empty({ message }: { message: string }) {
  return (
    <div className="card mx-auto max-w-md p-8 text-center">
      <p className="text-sm leading-6">{message}</p>
      <Link href="/practice" className="btn-primary mt-5">
        К выбору тренировки
      </Link>
    </div>
  );
}
