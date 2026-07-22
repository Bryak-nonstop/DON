/**
 * Проверка целостности банка и движка. Запуск: npm test
 *
 * Гоняй это после каждого добавления заданий — скрипт ловит опечатки
 * в маркерах, дубли id, ответы вне диапазона и регрессии в проверке.
 */
import { parseBlanks, gradeItem, gradeWriting, normSentence } from '../src/lib/grade';
import { BANK, questionIdsOf, bankStats, buildExam, buildDrill, seededShuffle } from '../src/data';
import { toScaled } from '../src/lib/db';

let fail = 0;
const ok = (cond: boolean, msg: string) => {
  if (!cond) {
    console.log('  FAIL:', msg);
    fail++;
  }
};

/* 1. Уникальность идентификаторов */
const ids = new Set<string>();
const qids = new Set<string>();
for (const i of BANK) {
  ok(!ids.has(i.id), `дубликат id задания: ${i.id}`);
  ids.add(i.id);
  for (const q of questionIdsOf(i)) {
    ok(!qids.has(q), `дубликат id вопроса: ${q}`);
    qids.add(q);
  }
}

/* 2. Корректность MCQ */
for (const i of BANK) {
  if (i.type === 'daily_reading' || i.type === 'academic_reading') {
    for (const q of i.questions) {
      ok(q.options.length === 4, `${q.id}: вариантов ${q.options.length}, ожидалось 4`);
      ok(q.answer >= 0 && q.answer < q.options.length, `${q.id}: answer вне диапазона`);
      ok(new Set(q.options).size === 4, `${q.id}: повторяющиеся варианты`);
      ok(q.explain.length > 20, `${q.id}: объяснение пустое или слишком короткое`);
    }
  }
}

/* 3. Complete the Words */
for (const i of BANK) {
  if (i.type === 'complete_words') {
    const blanks = parseBlanks(i.text).filter((p) => p.kind === 'blank');
    ok(blanks.length >= 8 && blanks.length <= 12, `${i.id}: пропусков ${blanks.length}, ожидалось 8–12`);
    for (const b of blanks) {
      ok(/^[a-z]+$/i.test((b as { value: string }).value), `${i.id}: некорректный пропуск`);
    }
  }
}

/* 4. Build a Sentence */
for (const i of BANK) {
  if (i.type === 'build_sentence') {
    ok(i.answer.length >= 5, `${i.id}: слишком мало блоков`);
    for (const w of i.answer) ok(!!w.trim() && !w.includes(' '), `${i.id}: блок "${w}" некорректен`);
    const sh = seededShuffle(i.answer, 42);
    ok([...sh].sort().join('|') === [...i.answer].sort().join('|'), `${i.id}: shuffle теряет блоки`);
  }
}

/* 5. Проверка ответов */
for (const i of BANK) {
  if (i.type === 'daily_reading' || i.type === 'academic_reading') {
    const perfect = gradeItem(i, { kind: 'mcq', values: i.questions.map((q) => q.answer) }, 1000);
    ok(perfect.score === perfect.max, `${i.id}: верные ответы не дали максимум`);
    const empty = gradeItem(i, { kind: 'mcq', values: i.questions.map(() => null) }, 1000);
    ok(empty.score === 0, `${i.id}: пустой ответ дал баллы`);
  }
  if (i.type === 'complete_words') {
    const vals = parseBlanks(i.text)
      .filter((p) => p.kind === 'blank')
      .map((b) => (b as { value: string }).value);
    ok(gradeItem(i, { kind: 'blanks', values: vals }, 1000).score === vals.length, `${i.id}: верные буквы не дали максимум`);
    const messy = gradeItem(i, { kind: 'blanks', values: vals.map((v) => ` ${v.toUpperCase()} `) }, 1000);
    ok(messy.score === messy.max, `${i.id}: проверка чувствительна к регистру/пробелам`);
  }
  if (i.type === 'build_sentence') {
    ok(gradeItem(i, { kind: 'order', values: i.answer }, 1000).score === 1, `${i.id}: верный порядок не засчитан`);
    ok(gradeItem(i, { kind: 'order', values: [...i.answer].reverse() }, 1000).score === 0, `${i.id}: обратный порядок засчитан`);
  }
}

/* 6. Writing */
const emailItem = BANK.find((i) => i.type === 'write_email')!;
if (emailItem.type === 'write_email') {
  ok(gradeWriting(emailItem, '').score === 0, 'пустое письмо получило баллы');

  const good = `Dear Sir or Madam,

I am writing about order #48120, a pair of headphones which I ordered two weeks ago. Although the tracking page has shown "out for delivery" for nine days, the parcel has not arrived, because something appears to have gone wrong at the depot. For example, the status has not changed once since 3 May.

I would like you to resend the item rather than issue a refund, since I still want the headphones. Could you please confirm when a replacement will be dispatched?

Best regards,
Dex`;
  const g = gradeWriting(emailItem, good);
  ok(g.score > 0.75, `хорошее письмо оценено низко: ${g.score.toFixed(2)}`);
  ok(g.coverage.every((c) => c.hit), 'покрытие пунктов не распознано');
  ok(g.flags.length === 0, `ложные замечания: ${g.flags.join(' | ')}`);

  const short = gradeWriting(emailItem, 'I ordered headphones. They did not arrive. Please send them.');
  ok(short.score < g.score, 'короткий ответ не наказан за объём');
}

/* 7. Пробник */
const exam = buildExam(123);
ok(exam.items.length > 0, 'пробник пуст');
ok(new Set(exam.items.map((i) => i.id)).size === exam.items.length, 'в пробнике повторяются задания');
ok(exam.sections.reduce((s, x) => s + x.count, 0) === exam.items.length, 'сумма секций != числу заданий');

/* 8. Дрилл */
const acad = buildDrill({ type: 'academic_reading', register: 'academic', count: 3, seed: 7 });
ok(acad.length === 3, `дрилл вернул ${acad.length}, ожидалось 3`);
ok(acad.every((i) => i.register === 'academic'), 'фильтр register не сработал');

/* 9. Прочее */
ok(toScaled(100) === 30 && toScaled(0) === 1, 'шкала 1–30 сломана');
ok(normSentence('What time does it start?') === normSentence('what  time does it start'), 'normSentence нестабилен');

const st = bankStats();
console.log(`\nБанк: ${st.items} заданий, ${st.questions} вопросов`);
for (const [k, v] of Object.entries(st.byType)) {
  console.log(`  ${k.padEnd(18)} ${String(v.items).padStart(3)} заданий  ${String(v.questions).padStart(4)} вопросов`);
}
console.log(fail === 0 ? '\n✅ Все проверки пройдены' : `\n❌ Провалено проверок: ${fail}`);
process.exit(fail ? 1 : 0);
