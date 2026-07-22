import type { ReadingItem } from '@/lib/types';

export const dailyReading: ReadingItem[] = [
  {
    id: 'dr-01',
    type: 'daily_reading',
    register: 'general',
    title: 'Laundry room notice',
    stimulus: {
      kind: 'notice',
      heading: 'Westbrook Residences',
      sub: 'Laundry room — new payment system',
      body: `Starting 1 March, the coin slots on all washers and dryers will be removed. Loads will be paid for through the Westbrook app, which you can link to any debit card. Residents without a smartphone may purchase a prepaid card at the front desk during office hours. Machine 4 remains out of service until the replacement part arrives.`,
    },
    questions: [
      {
        id: 'dr-01-q1',
        prompt: 'What change is the notice announcing?',
        options: [
          'A new method of paying for laundry',
          'An increase in the price of a load',
          'The closure of the laundry room',
          'New opening hours for the front desk',
        ],
        answer: 0,
        explain:
          'Заголовок и первое предложение: монетоприёмники убирают, оплата — через приложение. Речь именно о способе оплаты.',
      },
      {
        id: 'dr-01-q2',
        prompt: 'What should a resident without a smartphone do?',
        options: [
          'Continue using coins after 1 March',
          'Buy a prepaid card at the front desk',
          'Use machine 4 instead',
          'Link a debit card to the app',
        ],
        answer: 1,
        explain: 'Прямо сказано: prepaid card at the front desk during office hours.',
      },
      {
        id: 'dr-01-q3',
        prompt: 'What can be inferred about machine 4?',
        options: [
          'It will not accept the app.',
          'It is the only dryer in the room.',
          'It is being repaired.',
          'It will be removed on 1 March.',
        ],
        answer: 2,
        explain:
          '«Out of service until the replacement part arrives» — ждут деталь, значит чинят. Про приложение и удаление ничего не сказано.',
      },
    ],
  },
  {
    id: 'dr-02',
    type: 'daily_reading',
    register: 'general',
    title: 'Bike share email',
    stimulus: {
      kind: 'email',
      to: 'd.moreau@dmail.com',
      from: 'support@cyclering.com',
      date: '14/04/2026',
      subject: 'Your ride on 12 April — charge explained',
      body: `Dear Mr Moreau,

Thank you for contacting us about the €14 charge on your account. Your ride on 12 April lasted 96 minutes. The first 30 minutes are included in your monthly membership; each additional 30-minute block costs €4, which accounts for €12. The remaining €2 is the out-of-zone return fee, as the bike was docked at Station 41, outside the standard service area.

If you believe the dock recorded your return incorrectly, reply with the time you finished your ride and we will check the station log.

Kind regards,
Elena Vasquez
Customer Support`,
    },
    questions: [
      {
        id: 'dr-02-q1',
        prompt: 'Why did Mr Moreau contact the company?',
        options: [
          'To cancel his membership',
          'To ask about an amount he was charged',
          'To report a broken bike',
          'To request a new docking station',
        ],
        answer: 1,
        explain: '«Thank you for contacting us about the €14 charge» — он спрашивал о списании.',
      },
      {
        id: 'dr-02-q2',
        prompt: 'What was the €2 portion of the charge for?',
        options: [
          'The first 30 minutes of the ride',
          'A late-night surcharge',
          'Returning the bike outside the service area',
          'A monthly membership fee',
        ],
        answer: 2,
        explain: 'Прямо: «out-of-zone return fee… docked at Station 41, outside the standard service area».',
      },
      {
        id: 'dr-02-q3',
        prompt: 'What does the email invite Mr Moreau to do if he disagrees?',
        options: [
          'Visit Station 41 in person',
          'Send the time he ended his ride',
          'Dispute the charge with his bank',
          'Upgrade to a longer membership',
        ],
        answer: 1,
        explain: '«Reply with the time you finished your ride and we will check the station log».',
      },
    ],
  },
  {
    id: 'dr-03',
    type: 'daily_reading',
    register: 'general',
    title: 'Community garden post',
    stimulus: {
      kind: 'post',
      author: 'Priya Raman',
      body: `Plot applications for the Hillside Community Garden open on Monday and they always go fast — last year every plot was claimed within four days.

A few things people ask me every spring. You do not need experience; half the gardeners here started with nothing but a packet of radish seeds. Water is included in the annual fee, but you bring your own tools, and there is a shed you can rent for a small extra charge if you don't want to carry them back and forth.

The one real commitment is the work day. Every plot holder owes four hours a season on shared maintenance — paths, fences, the compost bays. That's what keeps the fee as low as it is. Come see the place on Saturday if you're curious; I'll be at the gate from ten.`,
    },
    questions: [
      {
        id: 'dr-03-q1',
        prompt: 'What is the main purpose of the post?',
        options: [
          'To encourage people to apply for a garden plot',
          'To complain about the cost of the annual fee',
          'To teach beginners how to grow radishes',
          'To recruit staff for the compost bays',
        ],
        answer: 0,
        explain:
          'Пост объявляет об открытии заявок, снимает возражения новичков и зовёт посмотреть — это агитация подать заявку.',
      },
      {
        id: 'dr-03-q2',
        prompt: 'What is included in the annual fee?',
        options: ['Tools', 'A shed', 'Water', 'Seeds'],
        answer: 2,
        explain:
          '«Water is included in the annual fee, but you bring your own tools» — сарай платный отдельно, семена не упоминаются как включённые.',
      },
      {
        id: 'dr-03-q3',
        prompt: 'Why does Priya mention the work day?',
        options: [
          'To warn that plots are difficult to obtain',
          'To explain why the fee stays low',
          'To describe how the compost is made',
          'To suggest that beginners need training',
        ],
        answer: 1,
        explain: 'Прямая связка: «That\'s what keeps the fee as low as it is».',
      },
    ],
  },
  {
    id: 'dr-04',
    type: 'daily_reading',
    register: 'general',
    title: 'Clinic reminder',
    stimulus: {
      kind: 'notice',
      heading: 'Ashford Dental',
      sub: 'Appointment reminder — please read',
      body: `Your appointment is on Thursday at 4:15 PM. Please arrive fifteen minutes early to complete the updated medical history form; patients who arrive at the appointment time will be asked to reschedule if the form is not on file. Bring your insurance card. If you have taken any new medication in the last six months, list it on the form even if you no longer take it.`,
    },
    questions: [
      {
        id: 'dr-04-q1',
        prompt: 'What time should the patient arrive?',
        options: ['3:45 PM', '4:00 PM', '4:15 PM', '4:30 PM'],
        answer: 1,
        explain: 'Приём в 4:15, прийти на 15 минут раньше → 4:00 PM.',
      },
      {
        id: 'dr-04-q2',
        prompt: 'What happens to a patient who arrives exactly at 4:15 PM without the form?',
        options: [
          'They are seen immediately.',
          'They pay an additional fee.',
          'They may have to book another appointment.',
          'They complete the form after the appointment.',
        ],
        answer: 2,
        explain: '«Will be asked to reschedule if the form is not on file» — перенос записи.',
      },
      {
        id: 'dr-04-q3',
        prompt: 'What should be listed on the form?',
        options: [
          'Only medication currently being taken',
          'Any new medication from the past six months',
          'All medication ever taken',
          'Medication prescribed by Ashford Dental only',
        ],
        answer: 1,
        explain: '«Any new medication in the last six months… even if you no longer take it».',
      },
    ],
  },
  {
    id: 'dr-05',
    type: 'daily_reading',
    register: 'general',
    title: 'Course change email',
    stimulus: {
      kind: 'email',
      to: 'students-ling201@university.edu',
      from: 'r.okafor@university.edu',
      date: '02/09/2026',
      subject: 'LING 201 — room change and a small syllabus adjustment',
      body: `Dear all,

Two announcements before we begin next week.

First, we have been moved from Hartley 12 to Brenner 305. Brenner is the building behind the library, not the one next to it — this trips people up every year, so allow yourself an extra five minutes on the first day.

Second, the phonology unit will now come before the morphology unit rather than after it. Nothing is being removed and no deadline changes. I am making the swap because the guest speaker who works on tone systems can only visit in October, and the unit makes far more sense once you have heard her.

Please bring a printed copy of the transcription chart to the first class. There will not be printers available in Brenner.

Best,
Dr Okafor`,
    },
    questions: [
      {
        id: 'dr-05-q1',
        prompt: 'Why is the order of the units being changed?',
        options: [
          'A deadline was moved.',
          'Students requested the change.',
          'A guest speaker is only available in October.',
          'The morphology unit was removed.',
        ],
        answer: 2,
        explain:
          '«I am making the swap because the guest speaker… can only visit in October». Дедлайны, по её словам, не меняются.',
      },
      {
        id: 'dr-05-q2',
        prompt: 'Why does Dr Okafor describe where Brenner is?',
        options: [
          'Because students often go to the wrong building',
          'Because the library is closed',
          'Because Brenner has no printers',
          'Because the room number changed twice',
        ],
        answer: 0,
        explain: '«This trips people up every year» — предупреждает о типичной ошибке.',
      },
      {
        id: 'dr-05-q3',
        prompt: 'What are students asked to bring?',
        options: [
          'A laptop',
          'A printed transcription chart',
          'The syllabus',
          'A copy of the guest speaker’s article',
        ],
        answer: 1,
        explain: 'Последний абзац: printed copy of the transcription chart.',
      },
    ],
  },
  {
    id: 'dr-06',
    type: 'daily_reading',
    register: 'general',
    title: 'Gym closure notice',
    stimulus: {
      kind: 'notice',
      heading: 'Northgate Fitness',
      sub: 'Pool closed 8–22 July',
      body: `The pool will be drained and re-tiled from 8 to 22 July. The gym floor, studios, and sauna remain open throughout. Members whose plan is pool-only may either freeze their membership for the two weeks at no cost or use the full facility during the closure at no extra charge. To freeze, speak to reception before 6 July; freezing cannot be applied retroactively.`,
    },
    questions: [
      {
        id: 'dr-06-q1',
        prompt: 'What are pool-only members offered?',
        options: [
          'A refund of two weeks of fees',
          'A choice between freezing and full access',
          'Free sauna access only',
          'A discount on a full membership',
        ],
        answer: 1,
        explain: '«Either freeze… or use the full facility» — это выбор из двух опций, не возврат денег.',
      },
      {
        id: 'dr-06-q2',
        prompt: 'What does "freezing cannot be applied retroactively" mean for members?',
        options: [
          'They must request the freeze before it starts.',
          'The freeze lasts longer than two weeks.',
          'They cannot freeze a pool-only plan.',
          'The freeze begins automatically.',
        ],
        answer: 0,
        explain:
          'Задним числом заморозку не оформят → просить надо заранее, до 6 июля. Это и есть смысл retroactively здесь.',
      },
    ],
  },
  {
    id: 'dr-07',
    type: 'daily_reading',
    register: 'general',
    title: 'Repair café post',
    stimulus: {
      kind: 'post',
      author: 'Tomas Lindqvist',
      body: `Repair Café is this Sunday, 11 to 4, in the church hall. Bring one broken thing. Toasters, lamps, jeans with holes, bicycles, wobbly chairs — we have volunteers for all of it. What we cannot do: anything with a sealed battery, so no phones and no laptops, and nothing that plugs into the mains and also holds water, which sadly means kettles.

Fixing is free. Parts are not — if your toaster needs a new element, you pay for the element, usually a couple of euros.

Come early. The sewing table has one volunteer and by two o'clock she always has a queue.`,
    },
    questions: [
      {
        id: 'dr-07-q1',
        prompt: 'Which item would the Repair Café accept?',
        options: ['A laptop', 'An electric kettle', 'A bicycle', 'A mobile phone'],
        answer: 2,
        explain:
          'Велосипед прямо в списке. Ноутбук и телефон исключены (sealed battery), чайник — mains + water.',
      },
      {
        id: 'dr-07-q2',
        prompt: 'What do visitors have to pay for?',
        options: ['The volunteers’ time', 'Replacement parts', 'Entry to the hall', 'Nothing at all'],
        answer: 1,
        explain: '«Fixing is free. Parts are not.»',
      },
      {
        id: 'dr-07-q3',
        prompt: 'Why does Tomas advise arriving early?',
        options: [
          'The hall closes before four.',
          'Parts sell out quickly.',
          'One volunteer handles all sewing and gets busy.',
          'Only the first visitors are served free.',
        ],
        answer: 2,
        explain: 'Последний абзац: у швейного стола один волонтёр и очередь к двум часам.',
      },
    ],
  },
  {
    id: 'dr-08',
    type: 'daily_reading',
    register: 'general',
    title: 'Internship confirmation',
    stimulus: {
      kind: 'email',
      to: 'a.kovacs@dmail.com',
      from: 'people@northline.io',
      date: '19/05/2026',
      subject: 'Your first day at Northline',
      body: `Hi Anna,

Welcome aboard. Your internship starts on Monday 1 June at 9:30 — a later start than usual, since the first morning is orientation rather than team work.

Your laptop will be waiting at reception; you do not need to bring your own machine. Do bring photo ID, since building access cards cannot be issued without it, and you will otherwise spend the week signing in as a guest.

Dress is casual. Your mentor is Sam Ochieng from the platform team, and he will find you after orientation.

Rachel Berg
People Ops`,
    },
    questions: [
      {
        id: 'dr-08-q1',
        prompt: 'Why does the internship start at 9:30 rather than earlier?',
        options: [
          'Reception opens late.',
          'The first morning is orientation.',
          'Her mentor is unavailable earlier.',
          'The building access card takes time to print.',
        ],
        answer: 1,
        explain: '«A later start than usual, since the first morning is orientation».',
      },
      {
        id: 'dr-08-q2',
        prompt: 'What does Anna need to bring?',
        options: ['Her own laptop', 'Photo ID', 'A guest pass', 'Formal clothing'],
        answer: 1,
        explain:
          'Ноутбук выдадут, дресс-код casual, гостевой пропуск — это следствие отсутствия ID. Нужен именно photo ID.',
      },
      {
        id: 'dr-08-q3',
        prompt: 'What is implied about employees without an access card?',
        options: [
          'They cannot enter the building.',
          'They must sign in each time as a guest.',
          'They work from home.',
          'They report to People Ops daily.',
        ],
        answer: 1,
        explain:
          '«You will otherwise spend the week signing in as a guest» — вход возможен, но каждый раз через регистрацию.',
      },
    ],
  },
  {
    id: 'dr-09',
    type: 'daily_reading',
    register: 'general',
    title: 'Bus timetable notice',
    stimulus: {
      kind: 'notice',
      heading: 'Route 14 — temporary diversion',
      sub: '3 August until further notice',
      body: `Because of bridge works on Miller Street, Route 14 will run via Castle Road. The stops at Miller Street and Old Mill are not served during the diversion; the nearest alternative for both is Castle Road North, a five-minute walk. Journey times are approximately eight minutes longer. The first bus of the day departs at its usual time; later departures are unchanged on the timetable but may run late in the morning peak.`,
    },
    questions: [
      {
        id: 'dr-09-q1',
        prompt: 'What should a passenger who normally uses the Old Mill stop do?',
        options: [
          'Take a different route',
          'Walk to Castle Road North',
          'Board at Miller Street instead',
          'Wait for the first bus of the day',
        ],
        answer: 1,
        explain: 'Ближайшая замена обеих отменённых остановок — Castle Road North, пять минут пешком.',
      },
      {
        id: 'dr-09-q2',
        prompt: 'What does the notice say about the published timetable?',
        options: [
          'It has been rewritten for the diversion.',
          'Departure times are the same, but buses may be delayed at peak.',
          'All departures are eight minutes later.',
          'Only the first departure has changed.',
        ],
        answer: 1,
        explain:
          '«Later departures are unchanged on the timetable but may run late in the morning peak» — расписание то же, задержки возможны.',
      },
    ],
  },
  {
    id: 'dr-10',
    type: 'daily_reading',
    register: 'general',
    title: 'Language exchange post',
    stimulus: {
      kind: 'post',
      author: 'Mei-Lin Chao',
      body: `Our language exchange has been running for two years and I want to say clearly what it is and is not, because people arrive expecting a class.

It is not a class. Nobody teaches. You sit at a table, you speak the language on the table's sign for thirty minutes, then a bell rings and you move to another table and another language. Beginners are welcome at any table — the only rule is that you attempt the language rather than switching to English because it's faster.

Bring nothing. Buy a drink if you want one; the café lets us use the back room for free as long as some of us do.

Thursdays, seven o'clock, upstairs at Café Marta.`,
    },
    questions: [
      {
        id: 'dr-10-q1',
        prompt: 'What misconception is Mei-Lin correcting?',
        options: [
          'That the event costs money',
          'That the event is a language class',
          'That beginners are not allowed',
          'That the café is closed on Thursdays',
        ],
        answer: 1,
        explain: '«People arrive expecting a class… It is not a class. Nobody teaches.»',
      },
      {
        id: 'dr-10-q2',
        prompt: 'What is the only rule mentioned?',
        options: [
          'Buy a drink',
          'Stay at one table all evening',
          'Try to use the table’s language instead of English',
          'Arrive before seven o’clock',
        ],
        answer: 2,
        explain:
          '«The only rule is that you attempt the language rather than switching to English». Напиток — просьба, не правило.',
      },
      {
        id: 'dr-10-q3',
        prompt: 'Why does Mei-Lin mention buying a drink?',
        options: [
          'The room is free only if people buy something.',
          'Drinks are included in the price.',
          'The café requires every guest to order.',
          'It helps beginners relax.',
        ],
        answer: 0,
        explain: '«The café lets us use the back room for free as long as some of us do».',
      },
    ],
  },
];
