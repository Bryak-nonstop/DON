import type { ReadingItem } from '@/lib/types';

/** Академические тексты: 3 абзаца, 5 вопросов — main idea, vocab, detail, EXCEPT, purpose/inference. */

export const academicReading: ReadingItem[] = [
  {
    id: 'ar-01',
    type: 'academic_reading',
    register: 'academic',
    title: 'The Domestication of Fire',
    stimulus: {
      kind: 'passage',
      body: `Control of fire is often described as the invention that separated humans from other animals, but the archaeological record makes the story harder to tell than that. Burned bone and reddened sediment can be produced by a lightning strike as easily as by a hearth, so the presence of ash at a site proves very little on its own. What archaeologists look for instead is repetition: the same hearth, in the same spot, used again and again.

By that stricter standard, convincing evidence appears surprisingly late. Sites in Israel and South Africa dating to roughly 400,000 years ago contain layered hearths that were clearly maintained, and after that point fire is common at human sites across Eurasia. Claims for much earlier control — some reaching back a million years — rest on scattered burned material without the tell-tale repetition, and remain contested.

The consequences of cooking, however, are not in doubt. Cooked food releases more calories and takes far less time to chew; the guts of humans are unusually short for a primate of our size, and our teeth unusually small. One influential proposal holds that the energy freed by cooking is what paid for our expensive brains. The proposal is elegant, though it has an awkward feature: the anatomical changes it explains appear well before the earliest hearths anyone can defend.`,
    },
    questions: [
      {
        id: 'ar-01-q1',
        prompt: 'What is the passage mainly about?',
        options: [
          'The difficulty of dating archaeological sites in Africa',
          'Evidence for human control of fire and what it may explain',
          'The nutritional advantages of a cooked diet',
          'Differences between human and primate digestion',
        ],
        answer: 1,
        explain:
          'Абзац 1–2 — как доказывают контроль над огнём, абзац 3 — что этот контроль объясняет. Варианты A, C, D — детали внутри этой темы.',
      },
      {
        id: 'ar-01-q2',
        prompt: 'The word "contested" in paragraph 2 is closest in meaning to',
        options: ['disputed', 'forgotten', 'expensive', 'repeated'],
        answer: 0,
        explain:
          'Claims «rest on scattered burned material» и потому remain contested — то есть с ними спорят, они оспариваются.',
      },
      {
        id: 'ar-01-q3',
        prompt: 'According to the passage, why is ash alone weak evidence of human fire use?',
        options: [
          'Ash does not survive for 400,000 years.',
          'Natural events such as lightning also produce burned material.',
          'Ash cannot be dated accurately.',
          'Early humans rarely built hearths indoors.',
        ],
        answer: 1,
        explain: 'Прямо: «Burned bone and reddened sediment can be produced by a lightning strike as easily as by a hearth».',
      },
      {
        id: 'ar-01-q4',
        prompt: 'According to the passage, all of the following are true about cooking EXCEPT:',
        options: [
          'It increases the calories available from food.',
          'It reduces the time spent chewing.',
          'It is associated with short guts and small teeth in humans.',
          'It is confirmed to have begun one million years ago.',
        ],
        answer: 3,
        explain:
          'Заявки на миллион лет названы contested — то есть НЕ подтверждены. Остальные три утверждения в тексте есть.',
      },
      {
        id: 'ar-01-q5',
        prompt: 'Why does the author call the cooking proposal "awkward"?',
        options: [
          'It contradicts the evidence about gut size.',
          'The anatomical changes predate the reliable evidence for fire.',
          'It has never been tested experimentally.',
          'It applies only to sites in Eurasia.',
        ],
        answer: 1,
        explain:
          'Последнее предложение: изменения анатомии появляются раньше самых ранних защитимых очагов — то есть причина «опаздывает» за следствием.',
      },
    ],
  },
  {
    id: 'ar-02',
    type: 'academic_reading',
    register: 'academic',
    title: 'Why Cities Cluster',
    stimulus: {
      kind: 'passage',
      body: `Economists have long puzzled over why firms crowd into cities where rent and wages are highest. If a company could pay less elsewhere, why stay? The standard answer is agglomeration: being close to other firms produces savings that outweigh the costs.

Three mechanisms are usually distinguished. Sharing means that many firms can draw on one specialised supplier or one expensive piece of infrastructure that none could justify alone. Matching means that a thick labour market lets an unusual worker find an unusual job; in a small town, a person with a narrow skill may simply have no employer. Learning means that ideas move between people who bump into each other, in ways that are hard to reproduce over a wire.

Distinguishing the three is difficult, because they predict much the same outcome — productive firms in dense places. Learning is the hardest to measure, and the most frequently invoked. Studies that track patent citations find that inventors cite nearby work more often than distance alone would predict, which is suggestive; sceptics reply that inventors cluster because they work in the same industry, and the industry clusters for reasons of sharing and matching that have nothing to do with overheard conversations.`,
    },
    questions: [
      {
        id: 'ar-02-q1',
        prompt: 'Which of the following best states a main idea of the passage?',
        options: [
          'Cities are becoming too expensive for most firms.',
          'Agglomeration explains urban clustering, but its mechanisms are hard to tell apart.',
          'Learning is the most important cause of urban density.',
          'Patent data has settled the debate about why firms cluster.',
        ],
        answer: 1,
        explain:
          'Текст вводит агломерацию, разбирает три механизма и заканчивает тем, что различить их трудно. C и D — как раз то, что текст ставит под сомнение.',
      },
      {
        id: 'ar-02-q2',
        prompt: 'The word "thick" in paragraph 2 is closest in meaning to',
        options: ['slow', 'large and varied', 'poorly paid', 'tightly regulated'],
        answer: 1,
        explain:
          'Из контекста: густой рынок труда позволяет редкому работнику найти редкую работу — значит, большой и разнообразный.',
      },
      {
        id: 'ar-02-q3',
        prompt: 'According to the passage, what does "sharing" allow firms to do?',
        options: [
          'Hire workers with unusual skills',
          'Exchange ideas through informal contact',
          'Use a supplier or facility no single firm could afford',
          'Pay lower wages than firms in small towns',
        ],
        answer: 2,
        explain: '«One specialised supplier or one expensive piece of infrastructure that none could justify alone».',
      },
      {
        id: 'ar-02-q4',
        prompt: 'Why does the author mention patent citations?',
        options: [
          'To provide evidence that is suggestive of learning but not decisive',
          'To prove that inventors work better in cities',
          'To show that patents are concentrated in a few industries',
          'To argue that distance no longer matters for innovation',
        ],
        answer: 0,
        explain:
          'Автор называет данные «suggestive», а затем сразу приводит возражение скептиков — значит, доказательство неокончательное.',
      },
      {
        id: 'ar-02-q5',
        prompt: 'What can be inferred about the sceptics mentioned in paragraph 3?',
        options: [
          'They deny that firms cluster at all.',
          'They think patent data is falsified.',
          'They believe the citation pattern has an explanation other than learning.',
          'They argue that matching does not occur in large cities.',
        ],
        answer: 2,
        explain:
          'Скептики не отрицают кластеризацию — они объясняют её sharing и matching, а не «подслушанными разговорами».',
      },
    ],
  },
  {
    id: 'ar-03',
    type: 'academic_reading',
    register: 'academic',
    title: 'The Silence of Deep Water',
    stimulus: {
      kind: 'passage',
      body: `Sound travels roughly four times faster in seawater than in air, and it carries far further. For much of the twentieth century this was treated as a convenience — it made sonar possible — rather than as a fact about the animals already living there.

Whales exploit a layer of the ocean where sound bends back on itself instead of escaping. In this channel, a low-frequency call can travel for hundreds of kilometres, and possibly much further; the original 1940s estimates were extraordinary, and although later work revised them downward, the distances remain unlike anything on land. The channel exists because sound speed depends on both temperature and pressure, which change in opposite directions as depth increases. At a certain depth the two effects cancel, sound speed reaches a minimum, and any ray that strays upward or downward is refracted back toward that minimum.

Commercial shipping has raised low-frequency background noise in many ocean basins substantially since the middle of the last century, and shipping traffic occupies roughly the same frequencies as the calls. The effect is not that whales cannot hear; it is that the range at which they can hear each other shrinks. A population that once formed one acoustic community may now be several.`,
    },
    questions: [
      {
        id: 'ar-03-q1',
        prompt: 'What is the passage mainly about?',
        options: [
          'How sonar technology was developed',
          'A natural sound channel in the ocean and the effect of ship noise on it',
          'The frequencies used by different whale species',
          'Why sound travels faster in water than in air',
        ],
        answer: 1,
        explain:
          'Абзац 2 объясняет канал, абзац 3 — что с ним делает судоходство. Остальные варианты — детали или фон.',
      },
      {
        id: 'ar-03-q2',
        prompt: 'According to the passage, the sound channel exists because',
        options: [
          'temperature and pressure affect sound speed in opposite directions',
          'seawater is denser than fresh water',
          'whales call at low frequencies',
          'the ocean floor reflects sound upward',
        ],
        answer: 0,
        explain:
          '«Sound speed depends on both temperature and pressure, which change in opposite directions as depth increases» — на глубине эффекты гасят друг друга.',
      },
      {
        id: 'ar-03-q3',
        prompt: 'The word "refracted" in paragraph 2 is closest in meaning to',
        options: ['absorbed', 'amplified', 'bent', 'blocked'],
        answer: 2,
        explain:
          'Луч, ушедший вверх или вниз, refracted back — возвращается к минимуму; это изгиб траектории, а не поглощение или блокировка.',
      },
      {
        id: 'ar-03-q4',
        prompt: 'According to the passage, what is the effect of shipping noise on whales?',
        options: [
          'It makes whales deaf over time.',
          'It forces whales to call at higher frequencies.',
          'It reduces the distance over which whales can hear one another.',
          'It drives whales out of the sound channel.',
        ],
        answer: 2,
        explain:
          'Прямо и с оговоркой: «The effect is not that whales cannot hear; it is that the range… shrinks».',
      },
      {
        id: 'ar-03-q5',
        prompt: 'What does the author imply by saying a population "may now be several"?',
        options: [
          'Whale numbers have increased.',
          'Groups that could once communicate are now acoustically separated.',
          'Whales have migrated to several new basins.',
          'Several species now share one channel.',
        ],
        answer: 1,
        explain:
          'Раз дальность связи упала, единое акустическое сообщество распадается на изолированные — речь о связи, не о численности.',
      },
    ],
  },
  {
    id: 'ar-04',
    type: 'academic_reading',
    register: 'academic',
    title: 'Memory as Reconstruction',
    stimulus: {
      kind: 'passage',
      body: `The everyday metaphor for memory is storage: an event is recorded, filed, and later retrieved intact. Nearly a century of laboratory work suggests the metaphor is wrong in an interesting way. Remembering appears to be reconstructive — the brain assembles a plausible version of the past from fragments, general knowledge, and expectation, and the result feels exactly like a recording.

The classic demonstration is simple. Participants read a list of related words — bed, rest, tired, dream — and later report, with confidence, having seen the word sleep, which never appeared. The false memory is not a failure of attention; it is a by-product of the same process that lets us understand the list as a coherent whole in the first place. Suggestion works similarly: witnesses asked how fast cars were going when they "smashed" report higher speeds, and are more likely to remember broken glass that was not there, than witnesses asked when the cars "hit".

None of this means memory is unreliable in general, and the conclusion is regularly overstated in popular accounts. Gist is preserved well; it is detail that is fragile, and confidence tracks the vividness of a memory rather than its accuracy. That last dissociation is the finding with practical teeth, because courts, like the rest of us, treat a confident witness as an accurate one.`,
    },
    questions: [
      {
        id: 'ar-04-q1',
        prompt: 'Which of the following best states the main idea of the passage?',
        options: [
          'Memory is best understood as reconstruction rather than storage.',
          'Eyewitness testimony should not be admitted in court.',
          'People remember lists of related words poorly.',
          'Confidence improves the accuracy of memory.',
        ],
        answer: 0,
        explain:
          'Тезис в первом абзаце, остальное — доказательства и следствия. B — переусиление, которое текст сам критикует.',
      },
      {
        id: 'ar-04-q2',
        prompt: 'Why does the author mention the word "sleep"?',
        options: [
          'To show that participants were not paying attention',
          'To illustrate a false memory produced by normal comprehension',
          'To demonstrate the importance of sleep for memory',
          'To explain how word lists are constructed',
        ],
        answer: 1,
        explain:
          'Автор прямо говорит: это не сбой внимания, а побочный продукт того же процесса, что делает список осмысленным.',
      },
      {
        id: 'ar-04-q3',
        prompt: 'The word "fragile" in paragraph 3 is closest in meaning to',
        options: ['detailed', 'easily damaged', 'unimportant', 'recent'],
        answer: 1,
        explain: 'Противопоставление: gist preserved well ↔ detail is fragile, то есть легко искажается.',
      },
      {
        id: 'ar-04-q4',
        prompt: 'According to the passage, all of the following are true EXCEPT:',
        options: [
          'The wording of a question can change what a witness reports.',
          'The general gist of an event is remembered relatively well.',
          'Vivid memories are more accurate than vague ones.',
          'Reconstruction feels subjectively like recall.',
        ],
        answer: 2,
        explain:
          'Текст говорит обратное: уверенность отслеживает яркость, а НЕ точность. Остальные три утверждения в тексте есть.',
      },
      {
        id: 'ar-04-q5',
        prompt: 'Why does the author say the confidence–accuracy dissociation has "practical teeth"?',
        options: [
          'Because it is the only finding that has been replicated',
          'Because courts rely on confidence as a sign of accuracy',
          'Because it explains why witnesses lie',
          'Because it contradicts the reconstructive account',
        ],
        answer: 1,
        explain: 'Прямо в последнем предложении: суды принимают уверенного свидетеля за точного.',
      },
    ],
  },
  {
    id: 'ar-05',
    type: 'academic_reading',
    register: 'academic',
    title: 'The Fall of the Passenger Pigeon',
    stimulus: {
      kind: 'passage',
      body: `In the early nineteenth century the passenger pigeon was probably the most numerous bird on Earth. Flocks were described as darkening the sky for hours. By 1914 the species was extinct, and the speed of the collapse has never been fully explained by hunting alone, though hunting was intense and industrial: telegraph lines reported the location of nesting colonies, and railways carried the carcasses to city markets by the wagonload.

The complication is arithmetic. A population in the billions should absorb enormous losses. The favoured explanation is that the pigeon's numbers were not a buffer but a requirement. The birds nested in vast dense colonies, and this appears to have been their principal defence: predators could eat their fill and still leave the great majority untouched. Below some threshold, the strategy inverts — a small colony is simply a convenient meal — and the species had no fallback behaviour, no way of nesting in scattered pairs.

Deforestation may have supplied the push. The eastern forests that produced the pigeon's food were cleared through the same decades, and mast crops fail in some years by nature; a bird that had always answered a bad year by moving somewhere else needed somewhere else to exist. What killed the passenger pigeon, on this account, was not any single pressure but the loss of the conditions its one strategy required.`,
    },
    questions: [
      {
        id: 'ar-05-q1',
        prompt: 'What is the main point of the passage?',
        options: [
          'Hunting was the sole cause of the passenger pigeon’s extinction.',
          'The pigeon’s extinction is best explained by its dependence on large colonies and intact forests.',
          'Railways were responsible for the destruction of eastern forests.',
          'Large populations are always safe from extinction.',
        ],
        answer: 1,
        explain:
          'Текст прямо отвергает объяснение «только охота» и строит объяснение через колониальность + утрату лесов.',
      },
      {
        id: 'ar-05-q2',
        prompt: 'According to the passage, the pigeon’s dense colonies functioned mainly as',
        options: [
          'a way of finding mates',
          'a defence against predators',
          'a method of locating food',
          'a response to deforestation',
        ],
        answer: 1,
        explain:
          '«This appears to have been their principal defence: predators could eat their fill and still leave the great majority untouched».',
      },
      {
        id: 'ar-05-q3',
        prompt: 'The word "inverts" in paragraph 2 is closest in meaning to',
        options: ['reverses', 'strengthens', 'spreads', 'repeats'],
        answer: 0,
        explain:
          'Ниже порога стратегия из защиты превращается в уязвимость — то есть работает наоборот.',
      },
      {
        id: 'ar-05-q4',
        prompt: 'Why does the author mention telegraph lines and railways?',
        options: [
          'To show how hunting became efficient and large-scale',
          'To explain how the forests were cleared',
          'To describe how scientists tracked the flocks',
          'To argue that technology saved the species temporarily',
        ],
        answer: 0,
        explain:
          'Телеграф находил колонии, железные дороги вывозили тушки — это иллюстрация «intense and industrial» охоты.',
      },
      {
        id: 'ar-05-q5',
        prompt: 'What can be inferred about a species that can nest in scattered pairs?',
        options: [
          'It would produce more offspring than the passenger pigeon.',
          'It would be more likely to survive a drop in population.',
          'It would be immune to deforestation.',
          'It would form larger colonies over time.',
        ],
        answer: 1,
        explain:
          'Гибель связана с отсутствием запасной стратегии («no fallback behaviour»). Значит, наличие такой стратегии повышает шансы пережить падение численности.',
      },
    ],
  },
  {
    id: 'ar-06',
    type: 'academic_reading',
    register: 'academic',
    title: 'Standardising Time',
    stimulus: {
      kind: 'passage',
      body: `Before the 1880s, most towns kept their own time, set by the sun at local noon. Two cities a hundred kilometres apart differed by several minutes, and nobody minded, because nobody could travel between them faster than the difference accumulated.

Railways ended the arrangement, and not for reasons of elegance. A single-track line carries trains in both directions, and safety depends on knowing where a train is at a given moment. If the dispatcher's clock and the driver's clock disagree by four minutes, the margin that keeps two trains apart disappears. Railway companies therefore began imposing their own time along their lines, which produced a new absurdity: a station clock showing railway time next to a town clock showing local time, three minutes apart, both correct.

Resistance was real and is often misremembered as mere provincial stubbornness. Local time was a public good administered locally, and standard time transferred that authority to distant companies and eventually to governments. Cincinnati held out for years. What finally settled the question was not persuasion but the ordinary experience of missing trains — a form of argument that requires no agreement about principle.`,
    },
    questions: [
      {
        id: 'ar-06-q1',
        prompt: 'What is the passage mainly about?',
        options: [
          'How railways forced the adoption of standard time and why it was resisted',
          'The technical difficulty of building accurate clocks',
          'The history of the city of Cincinnati',
          'Why local noon differs between towns',
        ],
        answer: 0,
        explain:
          'Абзац 2 — причина (железные дороги), абзац 3 — сопротивление и развязка. Остальное — фон.',
      },
      {
        id: 'ar-06-q2',
        prompt: 'According to the passage, why did railways need standard time?',
        options: [
          'To make timetables easier to print',
          'Because disagreeing clocks eliminated the safety margin between trains',
          'To compete with local governments',
          'Because sun-based time was inaccurate',
        ],
        answer: 1,
        explain:
          '«If the dispatcher\'s clock and the driver\'s clock disagree by four minutes, the margin that keeps two trains apart disappears».',
      },
      {
        id: 'ar-06-q3',
        prompt: 'Why does the author describe the two clocks in a station as "both correct"?',
        options: [
          'To show that neither system was accurate',
          'To illustrate that each clock was right within its own system',
          'To argue that railway time was superior',
          'To explain why clocks were expensive',
        ],
        answer: 1,
        explain:
          'Смысл абсурда: часы показывают разное время, но каждое верно по своему стандарту — противоречия внутри системы нет.',
      },
      {
        id: 'ar-06-q4',
        prompt: 'According to the passage, opposition to standard time was based mainly on',
        options: [
          'the cost of new clocks',
          'the loss of local control over a public good',
          'a preference for solar observation',
          'confusion among railway drivers',
        ],
        answer: 1,
        explain:
          '«Standard time transferred that authority to distant companies and eventually to governments» — вопрос власти, а не упрямства или цены.',
      },
      {
        id: 'ar-06-q5',
        prompt: 'What does the author suggest about how the dispute ended?',
        options: [
          'Opponents were convinced by the railways’ arguments.',
          'Governments banned local time.',
          'Practical inconvenience settled it without resolving the principle.',
          'Cincinnati never adopted standard time.',
        ],
        answer: 2,
        explain:
          '«Not persuasion but the ordinary experience of missing trains — a form of argument that requires no agreement about principle».',
      },
    ],
  },
  {
    id: 'ar-07',
    type: 'academic_reading',
    register: 'academic',
    title: 'Plants That Talk',
    stimulus: {
      kind: 'passage',
      body: `A damaged leaf releases volatile compounds into the air, and neighbouring plants exposed to those compounds strengthen their own chemical defences before any insect reaches them. The phenomenon is well replicated, and it is routinely described as plants "warning" each other — language that smuggles in an assumption worth examining.

Warning implies a signal that evolved because the receiver benefits, and evolution does not readily favour helping strangers at a cost to oneself. An alternative reading fits the data at least as well. Volatiles may be unavoidable by-products of tissue damage, in which case the emitter is not signalling but leaking, and the neighbour is not being warned but eavesdropping. A third possibility is that the emitter is talking to itself: a compound carried on the wind from one branch to another may travel faster than any message sent through the plant's own vascular tissue, and the fact that other individuals can intercept it is incidental.

Experiments have begun to separate these accounts. Emission is stronger between related individuals in some species, which is hard to explain by leakage. But the eavesdropping and self-signalling accounts are not exclusive, and the honest summary is that plants exchange chemical information whose function is still under argument — a less satisfying sentence than "plants talk", and a more accurate one.`,
    },
    questions: [
      {
        id: 'ar-07-q1',
        prompt: 'Which of the following best states the main idea?',
        options: [
          'Plants cannot communicate with each other.',
          'The exchange of volatiles is real, but calling it communication assumes what needs proving.',
          'Volatile compounds are the plant’s main defence against insects.',
          'Related plants always share information.',
        ],
        answer: 1,
        explain:
          'Автор не отрицает явление — он оспаривает слово «warning» и перечисляет альтернативные объяснения.',
      },
      {
        id: 'ar-07-q2',
        prompt: 'According to the passage, what problem does the word "warning" create?',
        options: [
          'It suggests a benefit to the receiver that evolution would not easily favour.',
          'It implies that plants have a nervous system.',
          'It exaggerates the speed of the response.',
          'It confuses insects with neighbouring plants.',
        ],
        answer: 0,
        explain:
          '«Warning implies a signal that evolved because the receiver benefits, and evolution does not readily favour helping strangers at a cost to oneself».',
      },
      {
        id: 'ar-07-q3',
        prompt: 'The word "incidental" in paragraph 2 is closest in meaning to',
        options: ['harmful', 'not the main purpose', 'frequently observed', 'poorly understood'],
        answer: 1,
        explain:
          'В гипотезе «self-signalling» перехват соседями — побочный эффект, а не цель. Значит, не главное назначение.',
      },
      {
        id: 'ar-07-q4',
        prompt: 'Which finding is hardest for the leakage account to explain?',
        options: [
          'Volatiles travel through the air.',
          'Defences strengthen before insects arrive.',
          'Emission is stronger between related individuals.',
          'Compounds move faster than vascular signals.',
        ],
        answer: 2,
        explain:
          'Автор называет именно это: «Emission is stronger between related individuals in some species, which is hard to explain by leakage».',
      },
      {
        id: 'ar-07-q5',
        prompt: 'What is the author’s attitude in the final sentence?',
        options: [
          'Dismissive of the research',
          'Preferring accuracy over an appealing summary',
          'Confident that self-signalling is correct',
          'Critical of the experiments’ design',
        ],
        answer: 1,
        explain:
          '«A less satisfying sentence… and a more accurate one» — автор сознательно выбирает точность вместо красивой формулировки.',
      },
    ],
  },
  {
    id: 'ar-08',
    type: 'academic_reading',
    register: 'academic',
    title: 'The Economics of Free',
    stimulus: {
      kind: 'passage',
      body: `A price of zero does not behave like a very low price. In one well-known experiment, shoppers chose between an expensive chocolate at fifteen cents and an ordinary one at one cent; most took the expensive one. When both prices were cut by a single cent — fourteen and zero — the majority reversed, even though the difference between the options was unchanged. Nothing in standard price theory predicts a reversal from a change that leaves the relative price identical.

Several explanations compete. One holds that zero removes the possibility of loss: any purchase carries the risk of regret, and a free item cannot disappoint in that particular way. Another appeals to cognitive cost, arguing that a free item requires no calculation at all, and that avoiding the calculation is itself worth something. The two accounts are hard to separate experimentally, because both predict the same reversal.

Firms exploit the effect in ways that are not always benign. Free shipping above a threshold reliably increases order sizes, sometimes by more than the shipping was worth, so the customer pays for the free thing several times over. Free trials rely on the fact that cancelling later requires an action, and actions are what people fail to take. The effect is real, well documented, and mostly not on the customer's side.`,
    },
    questions: [
      {
        id: 'ar-08-q1',
        prompt: 'What is the passage mainly about?',
        options: [
          'How chocolate is priced in supermarkets',
          'The unusual behaviour of a zero price and how firms use it',
          'Why free trials should be banned',
          'The difference between cognitive cost and loss aversion',
        ],
        answer: 1,
        explain:
          'Абзац 1 — эффект, абзац 2 — объяснения, абзац 3 — применение фирмами. B охватывает всё это.',
      },
      {
        id: 'ar-08-q2',
        prompt: 'Why is the chocolate experiment surprising to standard price theory?',
        options: [
          'The expensive chocolate was preferred at first.',
          'Shoppers ignored quality entirely.',
          'The relative price of the two options did not change, but the choice did.',
          'Both prices were reduced by the same percentage.',
        ],
        answer: 2,
        explain:
          'Оба варианта подешевели на один цент — разница осталась 14 центов, а выбор перевернулся. Именно это теория не предсказывает.',
      },
      {
        id: 'ar-08-q3',
        prompt: 'According to the passage, why are the two explanations hard to separate?',
        options: [
          'Neither has been tested.',
          'They make the same prediction.',
          'They rely on the same experiment.',
          'They contradict each other.',
        ],
        answer: 1,
        explain: '«The two accounts are hard to separate experimentally, because both predict the same reversal».',
      },
      {
        id: 'ar-08-q4',
        prompt: 'According to the passage, all of the following are true about free shipping EXCEPT:',
        options: [
          'It increases the size of orders.',
          'It can cost the customer more than the shipping was worth.',
          'It requires a minimum order value.',
          'It reduces the number of items returned.',
        ],
        answer: 3,
        explain: 'Про возвраты в тексте нет ни слова. Остальные три пункта — прямо в третьем абзаце.',
      },
      {
        id: 'ar-08-q5',
        prompt: 'Why does the author mention that "actions are what people fail to take"?',
        options: [
          'To explain why free trials are profitable',
          'To criticise customers for being lazy',
          'To show that cancelling is impossible',
          'To argue that trials should be shorter',
        ],
        answer: 0,
        explain:
          'Отмена требует действия, а действия люди не совершают — поэтому пробный период превращается в подписку. Это объяснение прибыльности, а не упрёк.',
      },
    ],
  },
  {
    id: 'ar-09',
    type: 'academic_reading',
    register: 'academic',
    title: 'Reading the Ice',
    stimulus: {
      kind: 'passage',
      body: `Snow that falls on the centre of an ice sheet does not melt. It is buried, compressed, and eventually sealed, and the air trapped between the grains becomes bubbles. A core drilled through such ice recovers a column of samples of the ancient atmosphere itself — not a proxy for it, but the gas.

This directness is what makes ice cores unusual among climate records, and it is also where the interpretation gets delicate. Bubbles seal only when the snow has compacted enough to become impermeable, which happens tens of metres down and takes decades to centuries. The air in a bubble is therefore always younger than the ice around it, and the gap must be modelled rather than measured. In cores from very cold, dry sites, where snow accumulates slowly, the gap can exceed a thousand years — precisely the sites that yield the longest records.

This is not a flaw so much as a constraint that has to be respected. It is why the fine ordering of events at the end of an ice age — whether carbon dioxide rose before or after temperature — resisted resolution for so long, and why claims in either direction were made confidently long before the dating was good enough to support them.`,
    },
    questions: [
      {
        id: 'ar-09-q1',
        prompt: 'What is the main idea of the passage?',
        options: [
          'Ice cores preserve ancient air directly, but dating that air is genuinely difficult.',
          'Ice cores are the least reliable climate record.',
          'Carbon dioxide always rose before temperature.',
          'Snow at the centre of ice sheets never melts.',
        ],
        answer: 0,
        explain:
          'Абзац 1 — прямота записи, абзацы 2–3 — сложность датировки. B слишком сильно, C — как раз то, что не решено.',
      },
      {
        id: 'ar-09-q2',
        prompt: 'The word "impermeable" in paragraph 2 is closest in meaning to',
        options: [
          'not allowing gas to pass through',
          'extremely cold',
          'thousands of years old',
          'easy to drill',
        ],
        answer: 0,
        explain:
          'Пузырьки запечатываются, когда снег уплотнился настолько, что газ уже не проходит.',
      },
      {
        id: 'ar-09-q3',
        prompt: 'According to the passage, why is the air in a bubble younger than the surrounding ice?',
        options: [
          'The gas chemically reacts with the ice over time.',
          'Air continues to circulate until the snow seals, long after the snow fell.',
          'Bubbles form only during warm periods.',
          'The drilling process introduces modern air.',
        ],
        answer: 1,
        explain:
          'Запечатывание происходит на десятках метров глубины и занимает десятилетия-века, поэтому воздух моложе льда.',
      },
      {
        id: 'ar-09-q4',
        prompt: 'What is ironic about sites where the age gap is largest?',
        options: [
          'They are the easiest to drill.',
          'They contain no bubbles at all.',
          'They provide the longest climate records.',
          'They are the warmest sites available.',
        ],
        answer: 2,
        explain:
          '«The gap can exceed a thousand years — precisely the sites that yield the longest records»: лучшие архивы имеют худшую датировку.',
      },
      {
        id: 'ar-09-q5',
        prompt: 'Why does the author mention the end of an ice age?',
        options: [
          'To show a question whose answer depends on the dating problem',
          'To prove that temperature rose first',
          'To explain how ice ages begin',
          'To argue that ice cores should not be used',
        ],
        answer: 0,
        explain:
          'Порядок событий (CO₂ и температура) невозможно установить точнее, чем позволяет датировка, — это иллюстрация ограничения.',
      },
    ],
  },
  {
    id: 'ar-10',
    type: 'academic_reading',
    register: 'academic',
    title: 'The Invention of Childhood',
    stimulus: {
      kind: 'passage',
      body: `The historian Philippe Ariès argued in 1960 that childhood as we understand it — a protected stage with its own clothing, games, and emotional expectations — is a modern invention, and that medieval Europe recognised no such category. His evidence was largely pictorial: in medieval painting, children appear as small adults, dressed as adults, occupied as adults.

The thesis was influential and is now substantially rejected in its strong form. Later historians pointed out that painting conventions are conventions, not photographs; medieval artists rendered many things unrealistically, and the absence of a distinct visual style for children may say more about workshops than about feelings. Legal records, meanwhile, show age thresholds for responsibility, and letters and coroners' reports show grief at the death of a child that is unmistakable and quite unlike what Ariès's account would lead one to expect.

What survives is weaker and more interesting than the original claim. The category exists in every period, but its content is historically specific: what a child is for, when childhood ends, which activities belong to it, and how much protection is owed have all changed dramatically — and the current answers are also local, also recent, and equally likely to look strange to someone reading about us.`,
    },
    questions: [
      {
        id: 'ar-10-q1',
        prompt: 'What is the passage mainly about?',
        options: [
          'How medieval painters depicted the human body',
          'The rise, rejection, and partial survival of a thesis about childhood',
          'Why medieval parents did not love their children',
          'The legal status of children in medieval Europe',
        ],
        answer: 1,
        explain:
          'Структура текста: тезис Ариеса → его опровержение → что от него осталось. Остальные варианты — детали.',
      },
      {
        id: 'ar-10-q2',
        prompt: 'What was the basis of Ariès’s argument?',
        options: ['Legal records', 'Coroners’ reports', 'Depictions in painting', 'Personal letters'],
        answer: 2,
        explain: '«His evidence was largely pictorial». Правовые записи и письма — это как раз контраргументы.',
      },
      {
        id: 'ar-10-q3',
        prompt: 'Why do later historians consider the pictorial evidence weak?',
        options: [
          'Few medieval paintings survive.',
          'Artistic conventions do not reliably record reality.',
          'The paintings were made long after the period.',
          'Children were rarely painted at all.',
        ],
        answer: 1,
        explain:
          '«Painting conventions are conventions, not photographs; medieval artists rendered many things unrealistically».',
      },
      {
        id: 'ar-10-q4',
        prompt: 'According to the passage, all of the following count against Ariès EXCEPT:',
        options: [
          'Legal age thresholds for responsibility existed.',
          'Grief at children’s deaths is documented.',
          'Medieval art depicted many subjects unrealistically.',
          'Children in paintings wear adult clothing.',
        ],
        answer: 3,
        explain: 'Взрослая одежда на детях — это довод ЗА Ариеса, его собственное наблюдение. Остальные три — против.',
      },
      {
        id: 'ar-10-q5',
        prompt: 'What does the author imply in the final sentence?',
        options: [
          'Modern ideas of childhood are also products of a particular time and place.',
          'Future historians will confirm Ariès’s thesis.',
          'Childhood will eventually disappear as a category.',
          'Medieval attitudes were superior to modern ones.',
        ],
        answer: 0,
        explain:
          '«The current answers are also local, also recent, and equally likely to look strange» — автор поворачивает вывод на нас самих.',
      },
    ],
  },
];
