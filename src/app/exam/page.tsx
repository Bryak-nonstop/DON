import Link from 'next/link';
import { buildExam, questionCount } from '@/data';

export const dynamic = 'force-dynamic';

export default function ExamPage() {
  const { items, sections } = buildExam(1);
  const questions = items.reduce((s, i) => s + questionCount(i), 0);

  return (
    <div className="mx-auto max-w-2xl">
      <p className="label-eyebrow">Пробный экзамен</p>
      <h1 className="mt-2 text-2xl font-semibold tracking-tight">Reading + Writing, одним заходом</h1>
      <p className="mt-3 text-[15px] leading-7 text-muted">
        Структура повторяет реальный тест: два модуля Reading, затем Writing. Таймер один на весь
        пробник — распределять время внутри придётся самому, как на настоящем экзамене. По истечении
        времени работа сдаётся автоматически.
      </p>

      <div className="card mt-6 divide-y divide-line">
        {sections.map((s) => (
          <div key={s.label} className="flex items-center justify-between px-5 py-3.5 text-sm">
            <span className="font-medium">{s.label}</span>
            <span className="text-muted">{s.count} заданий</span>
          </div>
        ))}
        <div className="flex items-center justify-between bg-peri-soft px-5 py-3.5 text-sm">
          <span className="font-semibold">Итого</span>
          <span className="font-mono">
            {items.length} заданий · {questions} вопросов · 54 мин
          </span>
        </div>
      </div>

      <div className="mt-5 flex flex-wrap gap-2">
        <Link href="/exam/run" className="btn-primary">
          Начать пробник
        </Link>
        <Link href="/exam/run?untimed=1" className="btn-ghost">
          Без таймера
        </Link>
      </div>

      <p className="mt-6 text-xs leading-5 text-muted">
        Каждый запуск собирает новый набор заданий из базы. Секции Listening и Speaking отсутствуют,
        поэтому итог — это балл за Reading и Writing, а не за весь TOEFL.
      </p>
    </div>
  );
}
