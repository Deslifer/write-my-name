// Документы лежат в src/data/key-events/ — импортируются здесь явно и
// указываются в соответствующем поле href нужного блока.
import civilWarPdf from './key-events/Гражданская война на территории района.pdf';
import collectivizationPdf from './key-events/Коллективизация от ЯАЕ таблица.pdf';
import suntarChroniclePdf from './key-events/Летопись села Сунтар.pdf';

import naslegaPdf from './key-events/Наслега района к 1941 г.pdf';
import kolkhozyPdf from './key-events/Колхозы Сунтарского района к 1940 г.pdf';
import leadersPdf from './key-events/ВОВ руководители учреждений.pdf';
import faminePdf from './key-events/Причины и последствия голода ВОВ.pdf';
import demographicLossesPdf from './key-events/Демографические потери.pdf';
import councilChairsPdf from './key-events/Список председателей сельсоветов.pdf';
import ronoReportPdf from './key-events/Отчет сунтарского РОНО за годы ВОВ.pdf';
import laborMedalPdf from './key-events/Список награжденных медалью За доблестный труд.pdf';
import frontFamiliesHelpPdf from './key-events/Помощь семьям фронтовиков.pdf';
import livestockPdf from './key-events/Количество скота.pdf';
import naslegAwardsPdf from './key-events/Таблица награжденных по наслегам.pdf';

import petrovPathPdf from './key-events/Боевой путь снайпера Петрова Е.К.pdf';
import petrovAwardsPdf from './key-events/Звания и награды Е.К. Петрова.pdf';
import petrovWoundsPdf from './key-events/Ранения Е.К. Петрова.pdf';
import callToFrontPdf from './key-events/Вступительное и Призывы на фронт.pdf';
import suntaardarBookPdf from './key-events/Свод книги Сунтаардар сэрии сылларыгар.pdf';
import veteransBiosPdf from './key-events/Автобиографии ветеранов.pdf';
import kresthyakhBiosPdf from './key-events/Автобиографии ветеранов Крестяхского наслега.pdf';
import crimeaPdf from './key-events/Сунтарцы в Крыму.pdf';
import memoryBookPdf from './key-events/Книга памяти Сунтарского улуса.pdf';
import kurskBattlePdf from './key-events/Сунтарцы - Участники Курской битвы.pdf';
import participantBookPdf from './key-events/Я участник ВОВ.pdf';

// Две вводные темы — по замыслу макета ведут в Атлас (там, судя по всему,
// со временем появятся привязанные к этим периодам года/территории), а
// пока открывают присланные материалы напрямую.
export const PERIOD_CARDS = [
  {
    title: 'Гражданская война на территории района',
    text: 'Хроника антисоветского восстания, боёв на территории Сунтарского района и экспедиции Ивана Строда, завершившейся уникальным мирным соглашением и всеобщей амнистией',
    href: civilWarPdf,
  },
  {
    title: 'Коллективизация с 1930 по 1942 гг.',
    text: 'За этот период количество объединённых крестьянских дворов выросло почти в 10 раз — с 503 хозяйств до более чем 5 тысяч на пике коллективизации',
    href: collectivizationPdf,
  },
  {
    title: 'Летопись села Сунтар',
    text: 'Систематизированная хроника жизни села Сунтар и района с 1762 по 2024 год — от повседневных событий и демографии до биографий выдающихся земляков, составленная краеведом Яковлевым А.Е.',
    href: suntarChroniclePdf,
  },
];

// Список документов/материалов о участниках войны.
export const DOCUMENTS = [
  { title: 'Боевой путь снайпера Петрова Е.К.', href: petrovPathPdf },
  { title: 'Звания и награды Е.К. Петрова', href: petrovAwardsPdf },
  { title: 'Ранения Е.К. Петрова', href: petrovWoundsPdf },
  { title: 'Призывы на фронт', href: callToFrontPdf },
  { title: 'Свод книги «Сунтаардар сэрии сылларыгар»', href: suntaardarBookPdf },
  { title: 'Автобиографии ветеранов', href: veteransBiosPdf },
  { title: 'Автобиографии ветеранов Крестяхского наслега', href: kresthyakhBiosPdf },
  { title: 'Сунтарцы в Крыму', href: crimeaPdf },
  { title: 'Книга памяти Сунтарского улуса', href: memoryBookPdf },
  { title: 'Сунтарцы — участники Курской битвы', href: kurskBattlePdf },
];

export const PROMO_BOOK_HREF = participantBookPdf;

// "Жизнь Сунтарского района в годы войны" — сетка карточек-статей.
export const LIFE_CARDS = [
  {
    title: 'Наслега района к 1941 г.',
    text: 'Систематизированные данные о 35 наслегах Сунтарского района со времен ВОВ, актуализированные названия и границы на основе переписи 1939 года и краеведческих материалов',
    href: naslegaPdf,
  },
  {
    title: 'Колхозы Сунтарского района к 1940 г.',
    text: 'Публикация содержит сводную таблицу «Наслега и колхозы Сунтарского района к 1941 году», составленную А. Е. Яковлевым для книги «Во имя жизни» (2015 г.)',
    href: kolkhozyPdf,
  },
  {
    title: 'Руководители учреждений во время Великой Отечественной войны',
    text: 'Списки фиксируют пофамильный состав и точные даты кадровых изменений руководителей наслежных советов',
    href: leadersPdf,
  },
  {
    title: 'Причины и последствия голода Великой Отечественной войны',
    text: 'О причинах голода в Якутии в годы войны: неурожаи, изъятие скота и продуктов для фронта',
    href: faminePdf,
  },
  {
    title: 'Демографические потери',
    text: 'Демографические потери населения Сунтарского района в годы Великой Отечественной войны: цифры и данные',
    href: demographicLossesPdf,
  },
  {
    title: 'Отчёт Сунтарского РОНО за годы Великой Отечественной войны',
    text: 'Отчёт Сунтарского РайОНО о работе школ района в 1941–1945 годах',
    href: ronoReportPdf,
  },
  {
    title: 'Список награждённых медалью «За доблестный труд»',
    text: 'Список сунтарцев, награждённых медалью «За доблестный труд в Великой Отечественной войне 1941–1945 гг.»',
    href: laborMedalPdf,
  },
  {
    title: 'Помощь семьям фронтовиков',
    text: 'Государственная помощь семьям красноармейцев в годы Великой Отечественной войны на примере Сунтарского наслега',
    href: frontFamiliesHelpPdf,
  },
  {
    title: 'Количество скота',
    text: 'Численность скота в Сунтарском улусе в 1942 и 1944 годах: статистические данные',
    href: livestockPdf,
  },
  {
    title: 'Таблица награждённых по наслегам',
    text: 'Количество награждённых медалью «За доблестный труд» по наслегам Сунтарского района',
    href: naslegAwardsPdf,
  },
  {
    title: 'Список председателей сельсоветов',
    text: 'Список военнообязанных председателей сельсоветов Сунтарского района, составленный в июне 1943 года, с указанием года рождения и должности',
    href: councilChairsPdf,
  },
];
