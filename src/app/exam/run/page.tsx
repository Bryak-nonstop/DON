import SessionRunner from '@/components/SessionRunner';
import { buildExam } from '@/data';

export const dynamic = 'force-dynamic';

/** 35 мин Reading + 19 мин Writing ≈ реальные тайминги секций. */
const EXAM_MS = 54 * 60 * 1000;

export default function ExamRunPage({ searchParams }: { searchParams: { untimed?: string } }) {
  const seed = (Date.now() ^ 0x85ebca6b) >>> 0;
  const { items, sections } = buildExam(seed);

  // Подписи границ секций для панели прогресса.
  const markers: Record<number, string> = {};
  let cursor = 0;
  for (const s of sections) {
    markers[cursor] = s.label;
    cursor += s.count;
  }

  return (
    <SessionRunner
      items={items}
      label="Пробный экзамен — Reading & Writing"
      mode="exam"
      section="mixed"
      taskType={null}
      timeLimitMs={searchParams.untimed === '1' ? undefined : EXAM_MS}
      markers={markers}
    />
  );
}
