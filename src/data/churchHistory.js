// Документы лежат в src/data/church-history/ — импортируются здесь явно и
// указываются в соответствующем поле href нужного блока.
import blagochinieHistoryPdf from './church-history/История Сунтарского благочиния.pdf';
import christianitySpreadPdf from './church-history/Материалы по истории распространения христианства в Западной Якутии.pdf';
import biluchanParishPdf from './church-history/Билючанский приход ЯАЕ.pdf';
import biluchanChurchDocsPdf from './church-history/Документы Билючанской церкви.pdf';
import suntarChronicle1872Pdf from './church-history/Летопись Сунтарской церкви 1872.pdf';
import sheyaChroniclePdf from './church-history/Летопись Шеинской церкви от ЯАЕ.pdf';
import churches1902SummaryPdf from './church-history/Сводка 1902 года 7 церквей Сунтарского улуса.pdf';
import churches1916Pdf from './church-history/Церкви 12 благочиния за 1916.pdf';
import churchesTablePdf from './church-history/Церкви и часовни от ЯАЕ таблица.pdf';
import suntarChurch1794Pdf from './church-history/Сунтарская церковь 1794.pdf';
import elgyayChapel1866Pdf from './church-history/Эльгяйская часовня 1866.pdf';
import sheyaMetricBooksPdf from './church-history/История церквей через метрические книги. Шея.pdf';
import elgyayMetricBooksPdf from './church-history/История церквей через метрические книги. Эльгяй.pdf';
import elgyayFamilySummaryPdf from './church-history/Посемейная сводка. Эльгяйский приход за 1902-1916 годы.pdf';
import biluchanInventoryPdf from './church-history/Опись имущества. Билючанская Николаевская церковь.pdf';
import priestsPdf from './church-history/Священники.pdf';
import clergyPdf from './church-history/Священнослужители.pdf';

// Пока нет реальных ссылок на документы — href оставлен null, тогда строка
// рендерится не кликабельной (просто текст со стрелкой для консистентности
// вида), а не мёртвой ссылкой на "#".

export const ARCHIVE_MATERIALS = [
  { title: 'История Сунтарского благочиния', href: blagochinieHistoryPdf },
  {
    title: 'Материалы по истории распространения христианства в Западной Якутии',
    href: christianitySpreadPdf,
  },
];

export const CHRONICLE_CARDS = [
  { kicker: 'Статья', title: 'Билючанский приход ЯАЕ', href: biluchanParishPdf },
  {
    kicker: 'Конкурсная работа Яковлева',
    title: 'Документы Билючанской церкви',
    href: biluchanChurchDocsPdf,
  },
  { kicker: 'Летопись', title: 'Летопись Сунтарской церкви 1872 г.', href: suntarChronicle1872Pdf },
  {
    kicker: 'Летопись',
    title: 'Летопись Шеинской церкви от Яковлева А.Е.',
    href: sheyaChroniclePdf,
  },
];

export const GEOGRAPHY_TABLES = [
  { title: 'Сводка 1902 года 7 церквей Сунтарского улуса', href: churches1902SummaryPdf },
  { title: 'Церкви 12 благочиния за 1916', href: churches1916Pdf },
  { title: 'Церкви и часовни от ЯАЕ таблица', href: churchesTablePdf },
];

// Общая фотография храма на обе группы приходов справа от неё.
export const PARISHES = [
  {
    name: 'Приход села Сунтар',
    items: [{ title: 'Сунтарская церковь 1794 г.', href: suntarChurch1794Pdf }],
  },
  {
    name: 'Приход села Эльгяй',
    items: [{ title: 'Эльгяйская часовня 1866 г.', href: elgyayChapel1866Pdf }],
  },
];

export const ARCHIVAL_CARDS = [
  {
    kicker: 'Сборник архивных документов',
    title: 'История церквей через метрические книги. Шея',
    href: sheyaMetricBooksPdf,
  },
  {
    kicker: 'Сборник архивных документов',
    title: 'История церквей через метрические книги. Эльгяй',
    href: elgyayMetricBooksPdf,
  },
  {
    kicker: 'Посемейная сводка',
    title: 'Эльгяйский приход за 1902-1916 годы',
    href: elgyayFamilySummaryPdf,
  },
  {
    kicker: 'Опись имущества',
    title: 'Якутской епархия, Билючанская Николаевская церковь',
    href: biluchanInventoryPdf,
  },
];

export const PERSONALIA = [
  { title: 'Священники', href: priestsPdf },
  { title: 'Священнослужители', href: clergyPdf },
];
