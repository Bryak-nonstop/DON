import type { CompleteWordsItem } from '@/lib/types';

/**
 * Формат: {{xxx}} — буквы, которые студент должен вписать.
 * Рендерер сам превращает их в прочерки по числу букв.
 * Чтобы добавить абзац — просто скопируй объект и поставь новый id.
 */

export const completeWords: CompleteWordsItem[] = [
  {
    id: 'cw-01',
    type: 'complete_words',
    register: 'academic',
    title: 'Sleep architecture',
    text: `Sleep is not a single, uniform state. The brain cy{{cles}} through several st{{ages}} every night, and ea{{ch}} stage se{{rves}} a distinct pur{{pose}}. Deep sleep re{{pairs}} tissue and clears waste, wh{{ile}} REM sleep hel{{ps}} the brain or{{ganize}} new memories. Adults who consist{{ently}} sleep fewer than six hours show measurable declines in attention.`,
  },
  {
    id: 'cw-02',
    type: 'complete_words',
    register: 'general',
    title: 'Public libraries',
    text: `A public library is more th{{an}} a room full of books. Most branches now le{{nd}} tools, musical instruments, and even seeds, and they of{{fer}} free internet ac{{cess}} to anyone with a card. Librarians he{{lp}} people fill ou{{t}} job applications and prep{{are}} for citizenship tests. Bec{{ause}} the service costs nothing at the point of u{{se}}, it reaches residents who wo{{uld}} otherwise be left out.`,
  },
  {
    id: 'cw-03',
    type: 'complete_words',
    register: 'academic',
    title: 'Coral bleaching',
    text: `Corals live in partner{{ship}} with tiny algae that pro{{duce}} food through photosynthesis. Wh{{en}} the water gets too war{{m}}, the coral ex{{pels}} the algae and turns wh{{ite}}. This is cal{{led}} bleaching. A bleached coral is not de{{ad}} yet, b{{ut}} it is starving, and it will die if the heat cont{{inues}} for several weeks.`,
  },
  {
    id: 'cw-04',
    type: 'complete_words',
    register: 'general',
    title: 'Learning an instrument as an adult',
    text: `Many adults bel{{ieve}} that they are too o{{ld}} to learn an instrument. Research sug{{gests}} otherwise. Adult beginners of{{ten}} progress fas{{ter}} than children in the first ye{{ar}}, bec{{ause}} they understand theory and can prac{{tise}} deliberately. Wh{{at}} they usually la{{ck}} is not talent but unin{{terrupted}} time.`,
  },
  {
    id: 'cw-05',
    type: 'complete_words',
    register: 'academic',
    title: 'The printing press',
    text: `Before the printing pr{{ess}}, a single book took mon{{ths}} to copy by ha{{nd}}, and errors accumu{{lated}} with every copy. Movable type made it pos{{sible}} to produce identical pa{{ges}} in large numbers. The eff{{ect}} was not only chea{{per}} books; it was a shared, sta{{ble}} text that scholars in different cities co{{uld}} argue about with confidence.`,
  },
  {
    id: 'cw-06',
    type: 'complete_words',
    register: 'general',
    title: 'Why markets smell of bread',
    text: `Bakers at open-air markets usu{{ally}} start work bef{{ore}} dawn. By the ti{{me}} the first customers arr{{ive}}, the loaves are still war{{m}}, and the smell dr{{ifts}} down the who{{le}} row of stalls. Sellers kn{{ow}} this. A stall pla{{ced}} downwind of a bakery reliably ta{{kes}} more money.`,
  },
  {
    id: 'cw-07',
    type: 'complete_words',
    register: 'academic',
    title: 'Urban heat islands',
    text: `Cities are consist{{ently}} warmer than the countryside around th{{em}}. Asphalt and concrete abs{{orb}} sunlight during the d{{ay}} and rel{{ease}} it slowly at ni{{ght}}, so urban temperatures fall mu{{ch}} more slowly after sunset. Planting trees and using reflec{{tive}} roofing mater{{ials}} can reduce the eff{{ect}} by several degrees.`,
  },
  {
    id: 'cw-08',
    type: 'complete_words',
    register: 'academic',
    title: 'Bird migration',
    text: `Some birds tra{{vel}} thousands of kilometres twi{{ce}} a year. They navigate us{{ing}} the position of the s{{un}}, the stars, and the Earth's magnetic fie{{ld}}. Young birds on the{{ir}} first journey often fl{{y}} alone, wh{{ich}} suggests that the route is inher{{ited}} rather than lear{{ned}} from adults.`,
  },
  {
    id: 'cw-09',
    type: 'complete_words',
    register: 'general',
    title: 'Renting your first apartment',
    text: `Read the lease bef{{ore}} you sign it. Check who pa{{ys}} for heating, whe{{ther}} pets are allo{{wed}}, and how mu{{ch}} notice you mu{{st}} give before you mo{{ve}} out. Photograph every ro{{om}} on the day you arr{{ive}}. If something is alre{{ady}} broken, you want proof that it was not y{{ou}}.`,
  },
  {
    id: 'cw-10',
    type: 'complete_words',
    register: 'academic',
    title: 'Antibiotic resistance',
    text: `Bacteria repro{{duce}} quickly, and eve{{ry}} generation carries small mut{{ations}}. If an antibiotic kills mo{{st}} of a population but not al{{l}}, the survivors pa{{ss}} on whatever made th{{em}} resistant. Taking a full cou{{rse}} of medication mat{{ters}} for exa{{ctly}} this reason.`,
  },
];
