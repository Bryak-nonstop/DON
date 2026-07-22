import type { WriteEmailItem, WriteDiscussionItem } from '@/lib/types';

/* ------------------------------ Write an Email ---------------------------- */

export const writeEmail: WriteEmailItem[] = [
  {
    id: 'we-01',
    type: 'write_email',
    register: 'general',
    scenario:
      'You ordered a pair of headphones online two weeks ago. The tracking page has said "out for delivery" for nine days, and nothing has arrived. You still want the headphones rather than a refund.',
    bullets: [
      'Explain what you ordered and when.',
      'Describe the problem with the delivery.',
      'Say what you would like the company to do.',
    ],
    to: 'help@auralstore.com',
    subject: 'Order #48120 — still not delivered',
    minWords: 100,
    coverage: [
      { label: 'Что и когда заказал', keywords: ['ordered', 'order', 'bought', 'placed', 'weeks', 'ago', 'headphones'] },
      { label: 'Описание проблемы', keywords: ['tracking', 'delivery', 'delivered', 'arrive', 'arrived', 'days', 'status'] },
      { label: 'Просьба', keywords: ['could', 'would', 'please', 'send', 'resend', 'replacement', 'ask', 'request'] },
    ],
    checklist: [
      'Есть обращение и подпись.',
      'Каждый из трёх пунктов раскрыт хотя бы одним предложением.',
      'Тон вежливый, но конкретный — есть номер заказа и даты.',
      'Явно сказано, что нужен товар, а не возврат денег.',
    ],
  },
  {
    id: 'we-02',
    type: 'write_email',
    register: 'academic',
    scenario:
      'You are enrolled in a statistics course. You have a medical appointment that conflicts with the midterm exam. The syllabus says alternative dates are possible but must be requested at least a week in advance.',
    bullets: [
      'Identify yourself and the course.',
      'Explain why you cannot attend the exam.',
      'Ask about taking the exam at another time.',
    ],
    to: 'j.hartmann@university.edu',
    subject: 'STAT 240 midterm — request for an alternative date',
    minWords: 100,
    coverage: [
      { label: 'Кто вы и курс', keywords: ['student', 'enrolled', 'course', 'class', 'section', 'stat', 'my name'] },
      { label: 'Причина', keywords: ['appointment', 'medical', 'conflict', 'unable', 'cannot', 'unfortunately', 'scheduled'] },
      { label: 'Просьба', keywords: ['would', 'could', 'possible', 'alternative', 'reschedule', 'another', 'request'] },
    ],
    checklist: [
      'Указан курс и/или секция — преподаватель ведёт несколько групп.',
      'Причина названа, но без лишних медицинских подробностей.',
      'Есть отсылка к правилу из силлабуса (запрос за неделю).',
      'Предложены конкретные варианты времени или готовность подстроиться.',
    ],
  },
  {
    id: 'we-03',
    type: 'write_email',
    register: 'general',
    scenario:
      'Your building manager sent a notice saying the water will be shut off next Tuesday from 9:00 to 17:00. You work from home and this is a serious problem for you.',
    bullets: [
      'Say that you received the notice.',
      'Explain why the timing is difficult for you.',
      'Ask whether anything can be arranged.',
    ],
    to: 'manager@westbrookresidences.com',
    subject: 'Water shut-off on Tuesday',
    minWords: 100,
    coverage: [
      { label: 'Получил уведомление', keywords: ['notice', 'received', 'read', 'announcement', 'letter', 'saw'] },
      { label: 'Почему это проблема', keywords: ['work', 'home', 'difficult', 'problem', 'hours', 'because', 'day'] },
      { label: 'Просьба', keywords: ['could', 'would', 'possible', 'ask', 'arrange', 'alternative', 'whether'] },
    ],
    checklist: [
      'Проблема объяснена конкретно, а не «мне неудобно».',
      'Предложено хотя бы одно решение (другое время, предупреждение, доступ к воде).',
      'Тон сотрудничающий, а не требовательный.',
      'Письмо укладывается в 100–150 слов.',
    ],
  },
  {
    id: 'we-04',
    type: 'write_email',
    register: 'academic',
    scenario:
      'You attended a guest lecture on renewable energy and want to ask the speaker a question about a study she mentioned but did not name. You are writing a paper on the same topic.',
    bullets: [
      'Mention the lecture and what you found interesting.',
      'Explain what you are working on.',
      'Ask for the reference to the study.',
    ],
    to: 'c.palmer@envresearch.org',
    subject: 'Question about your lecture on grid storage',
    minWords: 100,
    coverage: [
      { label: 'Лекция и что понравилось', keywords: ['lecture', 'talk', 'attended', 'interesting', 'enjoyed', 'monday', 'presentation'] },
      { label: 'Над чем работаете', keywords: ['paper', 'writing', 'research', 'project', 'topic', 'working', 'course'] },
      { label: 'Просьба о ссылке', keywords: ['study', 'reference', 'cite', 'source', 'title', 'author', 'could you'] },
    ],
    checklist: [
      'Названо, что именно на лекции заинтересовало — не общая похвала.',
      'Понятно, зачем нужна ссылка.',
      'Вопрос сформулирован узко и на него легко ответить.',
      'Есть подпись с указанием вуза/курса.',
    ],
  },
  {
    id: 'we-05',
    type: 'write_email',
    register: 'general',
    scenario:
      'A friend has invited you to their wedding in another country next month. You cannot go — the trip is too expensive right now. You want to decline without damaging the friendship.',
    bullets: [
      'Thank your friend for the invitation.',
      'Explain that you cannot attend.',
      'Suggest another way to celebrate together.',
    ],
    to: 'nadia.k@dmail.com',
    subject: 'About the wedding',
    minWords: 100,
    coverage: [
      { label: 'Благодарность', keywords: ['thank', 'thanks', 'invitation', 'invited', 'honoured', 'glad', 'happy'] },
      { label: 'Отказ и причина', keywords: ['cannot', "can't", 'unable', 'afraid', 'unfortunately', 'travel', 'afford', 'expensive'] },
      { label: 'Альтернатива', keywords: ['instead', 'visit', 'call', 'celebrate', 'when', 'later', 'meet', 'come'] },
    ],
    checklist: [
      'Благодарность звучит искренне и конкретно.',
      'Отказ прямой — читатель не гадает, придёте вы или нет.',
      'Причина названа без чрезмерных оправданий.',
      'Предложение альтернативы конкретное (что, когда), а не «как-нибудь увидимся».',
    ],
  },
  {
    id: 'we-06',
    type: 'write_email',
    register: 'academic',
    scenario:
      'You are applying for a summer research position. The application requires a short email to the lab head explaining your interest. You have experience with embedded systems and data collection.',
    bullets: [
      'Say which position you are applying for.',
      'Describe relevant experience you have.',
      'Ask what the next step is.',
    ],
    to: 'lab-admissions@techinstitute.edu',
    subject: 'Application — summer research assistant, sensor networks',
    minWords: 100,
    coverage: [
      { label: 'Какая позиция', keywords: ['applying', 'position', 'apply', 'summer', 'assistant', 'role', 'advertised'] },
      { label: 'Опыт', keywords: ['experience', 'worked', 'built', 'project', 'course', 'skills', 'developed'] },
      { label: 'Следующий шаг', keywords: ['next', 'step', 'interview', 'documents', 'send', 'deadline', 'should'] },
    ],
    checklist: [
      'Позиция названа точно, как в объявлении.',
      'Опыт связан с задачами лаборатории, а не просто перечислен.',
      'Есть один конкретный пример проекта.',
      'Вопрос в конце требует короткого ответа.',
    ],
  },
  {
    id: 'we-07',
    type: 'write_email',
    register: 'general',
    scenario:
      'You booked a hotel room with a view of the sea and paid extra for it. On arrival you were given a room facing the car park. You have already stayed two nights.',
    bullets: [
      'Give the details of your booking.',
      'Describe what went wrong.',
      'Say what you want to happen now.',
    ],
    to: 'frontdesk@marinabay.com',
    subject: 'Room 214 — wrong room type',
    minWords: 100,
    coverage: [
      { label: 'Детали брони', keywords: ['booked', 'reservation', 'booking', 'room', 'nights', 'paid', 'reference'] },
      { label: 'Что пошло не так', keywords: ['view', 'instead', 'facing', 'car park', 'however', 'wrong', 'given'] },
      { label: 'Чего вы хотите', keywords: ['refund', 'move', 'change', 'difference', 'would like', 'request', 'compensate'] },
    ],
    checklist: [
      'Есть номер брони и даты — иначе жалобу не обработают.',
      'Разница между оплаченным и полученным сформулирована фактически.',
      'Требование конкретное: перевод в другой номер или возврат разницы.',
      'Нет оскорблений — это снижает шанс на решение.',
    ],
  },
  {
    id: 'we-08',
    type: 'write_email',
    register: 'academic',
    scenario:
      'Your group project partner has not responded to messages for ten days and the deadline is in a week. You need to inform the professor without simply blaming your partner.',
    bullets: [
      'Explain the situation with the group project.',
      'Describe what you have done so far.',
      'Ask for advice on how to proceed.',
    ],
    to: 'r.okafor@university.edu',
    subject: 'Group project — question about the deadline',
    minWords: 100,
    coverage: [
      { label: 'Ситуация', keywords: ['group', 'partner', 'project', 'responded', 'contact', 'weeks', 'days'] },
      { label: 'Что уже сделано', keywords: ['have', 'completed', 'finished', 'written', 'emailed', 'messaged', 'so far'] },
      { label: 'Просьба о совете', keywords: ['advice', 'should', 'recommend', 'suggest', 'how', 'proceed', 'options'] },
    ],
    checklist: [
      'Факты изложены нейтрально, без обвинений.',
      'Показано, что вы сами предприняли попытки связаться.',
      'Названо, какая часть работы уже готова.',
      'Вопрос открытый: вы просите совета, а не наказания партнёра.',
    ],
  },
];

/* ------------------------ Write for Academic Discussion -------------------- */

export const writeDiscussion: WriteDiscussionItem[] = [
  {
    id: 'wd-01',
    type: 'write_discussion',
    register: 'academic',
    course: 'Urban Studies',
    professor: 'Dr Reyes',
    question:
      'Many cities are considering making public transport completely free, funded through taxes rather than fares. Supporters say it increases ridership and reduces emissions; critics say the money would be better spent on making the service more frequent and reliable. Should public transport be free? Why or why not?',
    posts: [
      {
        author: 'Ivy',
        role: 'student',
        text: 'Free transport is the fastest way to get people out of cars. Price is the first thing anyone considers, and removing it entirely removes the decision. Cities that have tried it report immediate increases in ridership, and every car that stays parked is emissions we do not produce.',
      },
      {
        author: 'Karl',
        role: 'student',
        text: 'I would rather have a bus that comes every five minutes than a free bus that comes every twenty. The people who actually drive to work are not choosing cars to save two euros — they are choosing them because the bus is slow. Free service with no extra funding just means a crowded, underfunded system.',
      },
    ],
    minWords: 100,
    coverage: [
      { label: 'Своё мнение заявлено', keywords: ['i think', 'i believe', 'in my view', 'i agree', 'i disagree', 'my opinion', 'i would'] },
      { label: 'Ссылка на однокурсника', keywords: ['ivy', 'karl', 'point', 'argument', 'agree', 'disagree', 'as', 'while'] },
      { label: 'Аргумент/пример', keywords: ['because', 'for example', 'for instance', 'since', 'evidence', 'suggests', 'shows'] },
    ],
    checklist: [
      'Позиция ясна с первого предложения.',
      'Есть отсылка хотя бы к одному из постов — по имени.',
      'Приведён конкретный пример или причина, а не общее рассуждение.',
      'Добавлено что-то, чего нет у Айви и Карла, — иначе это пересказ.',
      'Не менее 100 слов.',
    ],
  },
  {
    id: 'wd-02',
    type: 'write_discussion',
    register: 'academic',
    course: 'Education Policy',
    professor: 'Dr Lindqvist',
    question:
      'Some universities have removed standardised tests such as the SAT from admissions, arguing that scores mostly measure family income. Others have reinstated them, arguing that without a common measure, admissions rely even more on advantages that are harder to see. Should universities require standardised tests? Why or why not?',
    posts: [
      {
        author: 'Priya',
        role: 'student',
        text: 'Test scores track family income closely, and expensive preparation buys points. A student who works twenty hours a week cannot compete with one who spends those hours in a prep course. Removing the test removes one clear channel through which money buys admission.',
      },
      {
        author: 'Daniel',
        role: 'student',
        text: 'Everything in an application tracks income — essays, extracurriculars, recommendation letters, all of it. At least a test score is the same task for everyone and can be studied for with a free book. When you remove it, you do not remove the advantage; you just move it somewhere less visible.',
      },
    ],
    minWords: 100,
    coverage: [
      { label: 'Своё мнение', keywords: ['i think', 'i believe', 'in my view', 'i agree', 'i disagree', 'my opinion', 'i would'] },
      { label: 'Ссылка на однокурсника', keywords: ['priya', 'daniel', 'point', 'argument', 'agree', 'disagree', 'while', 'as'] },
      { label: 'Аргумент/пример', keywords: ['because', 'for example', 'for instance', 'since', 'evidence', 'research', 'shows'] },
    ],
    checklist: [
      'Позиция ясна и не меняется по ходу текста.',
      'Есть отклик на конкретный довод Прии или Дэниела.',
      'Приведён пример или причина.',
      'Внесён новый аргумент, а не повтор чужого.',
      'Не менее 100 слов.',
    ],
  },
  {
    id: 'wd-03',
    type: 'write_discussion',
    register: 'academic',
    course: 'Media Studies',
    professor: 'Dr Amari',
    question:
      'Several countries have banned smartphones in schools during the whole school day, not only during lessons. Supporters point to improvements in attention and social interaction. Opponents argue that schools should teach students to manage devices rather than remove them. Should smartphones be banned in schools? Why or why not?',
    posts: [
      {
        author: 'Tomas',
        role: 'student',
        text: 'Attention is not a skill you can teach against a device engineered by thousands of people to capture it. Expecting a fifteen-year-old to self-regulate against that is not education, it is an unfair fight. Remove the phone and the problem disappears rather than being managed.',
      },
      {
        author: 'Mei-Lin',
        role: 'student',
        text: 'Students leave school eventually, and then the phone comes back with no rules attached. School is the one place where an adult is present who can help them build habits. A total ban postpones the problem to a moment when nobody is there to help.',
      },
    ],
    minWords: 100,
    coverage: [
      { label: 'Своё мнение', keywords: ['i think', 'i believe', 'in my view', 'i agree', 'i disagree', 'my opinion', 'i would'] },
      { label: 'Ссылка на однокурсника', keywords: ['tomas', 'mei-lin', 'mei', 'point', 'argument', 'agree', 'disagree', 'while'] },
      { label: 'Аргумент/пример', keywords: ['because', 'for example', 'for instance', 'since', 'experience', 'shows', 'evidence'] },
    ],
    checklist: [
      'Позиция заявлена прямо.',
      'Есть реакция на довод Томаса или Мэй-Лин.',
      'Приведён конкретный пример.',
      'Есть новый ракурс (возраст, предмет, тип школы и т. п.).',
      'Не менее 100 слов.',
    ],
  },
  {
    id: 'wd-04',
    type: 'write_discussion',
    register: 'academic',
    course: 'Environmental Policy',
    professor: 'Dr Okonkwo',
    question:
      'Some argue that focusing on individual actions — recycling, short showers, personal carbon footprints — distracts from the industrial sources that produce most emissions. Others argue that individual behaviour builds the public support that any large policy needs. Where should the emphasis go? Why?',
    posts: [
      {
        author: 'Anna',
        role: 'student',
        text: 'A hundred companies account for the majority of industrial emissions. My shower length is a rounding error. Worse, the concept of a personal carbon footprint was popularised by an oil company, which tells you exactly what work it was designed to do: move responsibility onto the people with the least power.',
      },
      {
        author: 'Sam',
        role: 'student',
        text: 'Policies do not appear from nowhere; voters have to want them. People who have changed something in their own lives vote differently, because they have already accepted that the problem is real. Individual action is not the solution, but it may be the thing that produces the constituency for one.',
      },
    ],
    minWords: 100,
    coverage: [
      { label: 'Своё мнение', keywords: ['i think', 'i believe', 'in my view', 'i agree', 'i disagree', 'my opinion', 'i would'] },
      { label: 'Ссылка на однокурсника', keywords: ['anna', 'sam', 'point', 'argument', 'agree', 'disagree', 'while', 'as'] },
      { label: 'Аргумент/пример', keywords: ['because', 'for example', 'for instance', 'since', 'evidence', 'data', 'shows'] },
    ],
    checklist: [
      'Позиция заявлена, даже если она компромиссная.',
      'Есть прямой отклик на Анну или Сэма.',
      'Аргумент подкреплён примером или причиной.',
      'Добавлено новое соображение.',
      'Не менее 100 слов.',
    ],
  },
  {
    id: 'wd-05',
    type: 'write_discussion',
    register: 'academic',
    course: 'Labour Economics',
    professor: 'Dr Vasquez',
    question:
      'Several companies have trialled a four-day working week with no reduction in pay. Reported results include stable output and lower burnout. Critics say the trials are self-selected — the companies that volunteer are the ones already able to absorb it — and that the model does not transfer to shift-based work. Should the four-day week become standard? Why or why not?',
    posts: [
      {
        author: 'Rosa',
        role: 'student',
        text: 'The trials keep finding the same thing: output does not fall. That tells us the fifth day was never producing much. If a company can deliver the same result in four days, the extra day was a habit, not a necessity, and we should stop treating it as one.',
      },
      {
        author: 'Ben',
        role: 'student',
        text: 'The trials are almost all knowledge work, where output is elastic and hard to measure anyway. A nurse cannot compress a shift, and a bus does not drive itself on Fridays. Making this standard means either hiring more people in exactly the sectors that already cannot hire, or excluding those workers from the policy.',
      },
    ],
    minWords: 100,
    coverage: [
      { label: 'Своё мнение', keywords: ['i think', 'i believe', 'in my view', 'i agree', 'i disagree', 'my opinion', 'i would'] },
      { label: 'Ссылка на однокурсника', keywords: ['rosa', 'ben', 'point', 'argument', 'agree', 'disagree', 'while', 'as'] },
      { label: 'Аргумент/пример', keywords: ['because', 'for example', 'for instance', 'since', 'evidence', 'sector', 'shows'] },
    ],
    checklist: [
      'Позиция сформулирована прямо.',
      'Есть отклик на довод Розы или Бена.',
      'Приведён конкретный пример или сектор.',
      'Внесено что-то новое (например, как быть со сменной работой).',
      'Не менее 100 слов.',
    ],
  },
  {
    id: 'wd-06',
    type: 'write_discussion',
    register: 'academic',
    course: 'Cultural Heritage',
    professor: 'Dr Bianchi',
    question:
      'Museums in Europe and North America hold large collections of objects taken from other countries during the colonial period. Some argue these objects should be returned. Others argue that large museums preserve and display them better and reach far more visitors. Should such objects be returned to their countries of origin? Why or why not?',
    posts: [
      {
        author: 'Kofi',
        role: 'student',
        text: 'The argument that a museum displays an object better is an argument that could justify taking it in the first place. Ownership is not a competition in curation. If the object was removed without consent, the question of who has the nicer building is not the question.',
      },
      {
        author: 'Hana',
        role: 'student',
        text: 'I do not think that settles it, though. Many objects have been in one place for two centuries and are now part of how millions of people encounter a culture at all. Returning everything would empty that encounter without guaranteeing a better one — and some of these objects are contested between several origin claimants.',
      },
    ],
    minWords: 100,
    coverage: [
      { label: 'Своё мнение', keywords: ['i think', 'i believe', 'in my view', 'i agree', 'i disagree', 'my opinion', 'i would'] },
      { label: 'Ссылка на однокурсника', keywords: ['kofi', 'hana', 'point', 'argument', 'agree', 'disagree', 'while', 'as'] },
      { label: 'Аргумент/пример', keywords: ['because', 'for example', 'for instance', 'since', 'case', 'evidence', 'shows'] },
    ],
    checklist: [
      'Позиция ясна, даже если она с оговорками.',
      'Есть прямой отклик на Кофи или Хану.',
      'Приведён пример или принцип.',
      'Добавлен новый аспект (например, спорное происхождение).',
      'Не менее 100 слов.',
    ],
  },
  {
    id: 'wd-07',
    type: 'write_discussion',
    register: 'academic',
    course: 'Computer Science and Society',
    professor: 'Dr Novak',
    question:
      'Some universities now allow students to use AI assistants for coursework as long as the use is disclosed. Others treat any use as academic misconduct. Supporters of permission say the tools are part of professional practice; opponents say students who use them do not build the underlying skill. What policy should universities adopt? Why?',
    posts: [
      {
        author: 'Yusuf',
        role: 'student',
        text: 'Every professional programmer uses these tools daily. Training students in an environment that bans them produces graduates who are worse at the actual job. We did not ban calculators in engineering; we changed what we tested.',
      },
      {
        author: 'Clara',
        role: 'student',
        text: 'The calculator comparison hides something. A calculator does arithmetic you already understand. These tools produce the reasoning, which is the thing the course exists to teach. Using one before you can do the task yourself is not efficiency — it is skipping the part where the learning happens.',
      },
    ],
    minWords: 100,
    coverage: [
      { label: 'Своё мнение', keywords: ['i think', 'i believe', 'in my view', 'i agree', 'i disagree', 'my opinion', 'i would'] },
      { label: 'Ссылка на однокурсника', keywords: ['yusuf', 'clara', 'point', 'argument', 'agree', 'disagree', 'while', 'as'] },
      { label: 'Аргумент/пример', keywords: ['because', 'for example', 'for instance', 'since', 'course', 'evidence', 'shows'] },
    ],
    checklist: [
      'Позиция заявлена прямо.',
      'Есть отклик на довод Юсуфа или Клары (например, на аналогию с калькулятором).',
      'Приведён пример.',
      'Добавлено что-то новое — скажем, различие между курсами или этапами обучения.',
      'Не менее 100 слов.',
    ],
  },
  {
    id: 'wd-08',
    type: 'write_discussion',
    register: 'academic',
    course: 'Public Health',
    professor: 'Dr Aliyev',
    question:
      'Some governments tax sugary drinks to reduce consumption. Evidence from several cities shows purchases fall after a tax is introduced. Critics argue the tax is regressive — it takes a larger share of income from poorer households, who also change their behaviour least. Are sugar taxes good policy? Why or why not?',
    posts: [
      {
        author: 'Lena',
        role: 'student',
        text: 'The purchase data is consistent across cities: the tax works. And the revenue is not thrown away — several cities fund school meals and water fountains with it, which reaches the same households the tax is said to burden.',
      },
      {
        author: 'Marco',
        role: 'student',
        text: 'Purchases falling in one city is not the same as consumption falling. People shop across the boundary. And "we will spend the revenue well" is a promise, not a mechanism — the tax is regressive on the day it is collected, and the spending is a separate decision that a later government can reverse.',
      },
    ],
    minWords: 100,
    coverage: [
      { label: 'Своё мнение', keywords: ['i think', 'i believe', 'in my view', 'i agree', 'i disagree', 'my opinion', 'i would'] },
      { label: 'Ссылка на однокурсника', keywords: ['lena', 'marco', 'point', 'argument', 'agree', 'disagree', 'while', 'as'] },
      { label: 'Аргумент/пример', keywords: ['because', 'for example', 'for instance', 'since', 'data', 'evidence', 'shows'] },
    ],
    checklist: [
      'Позиция ясна.',
      'Есть отклик на Лену или Марко — особенно на довод про покупки vs потребление.',
      'Приведены данные, пример или причина.',
      'Внесён новый аргумент.',
      'Не менее 100 слов.',
    ],
  },
];
