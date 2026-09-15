// Данные Атласа: для каждого года — ДВА независимых вида карты:
// external (внешние границы) и internal (внутреннее устройство).
// Год может иметь один вид, оба сразу, или ни одного (тогда подставляется
// серая заглушка — см. getAtlasView).
//
// Координаты путей заданы в единой системе SVG viewBox="0 0 1512 600",
// которая совпадает с макетом Figma (по вертикали смещена на -120px,
// т.к. в макете 0px — это верх страницы, а у нас шапка отрисовывается
// отдельным блоком высотой 120px над картой).
//
// У территории можно (необязательно) указать `info` — тогда клик по
// границе на карте откроет мини-модалку с этими данными. Если `info`
// не указан — клик ничего не открывает.
//
// Пример добавления нового года/вида (свои d-пути на общем viewBox 1512x600):
// 1850: {
//   external: {
//     title: 'Название административной единицы',
//     period: '1850 гг.',
//     territories: [
//       {
//         id: 'slug',
//         name: 'Название улуса',
//         color: '#RRGGBB',
//         d: 'M ... Z',
//         info: {                      // необязательно — без info модалка не откроется
//           summary: 'Пара предложений описания территории.',
//           facts: [
//             { label: 'Площадь', value: '12 300 км²' },
//             { label: 'Адм. центр', value: 'с. Название' },
//           ],
//         },
//       },
//     ],
//   },
//   internal: { ... }, // такая же структура, необязательно
// }
//
// --- Вид со внешним SVG-файлом (svgUrl) ---
// Такой вид не рисует пути вручную, а подгружает готовый SVG-файл — обычно
// это один и тот же «мастер-файл» со ВСЕМИ возможными фрагментами территорий
// (см. /maps/fragments/*.svg), в котором дизайнер один раз разметил границы
// самых мелких неделимых кусочков и присвоил им стабильные id (frag-001,
// frag-002, ...), никак не связанные с делением на районы конкретного года.
//
// В atlasData для года просто перечисляется, какие фрагменты в этом году
// складываются в один район — если район составлен из нескольких кусочков,
// значит на карте у них будет один и тот же color и один и тот же id района.
// Компонент ExternalSvgMap сам красит нужные фрагменты и вешает на них
// общий data-territory, так что клик/наведение работают на уровне района:
//
// 1850: {
//   external: {
//     title: 'Название',
//     period: '1850 гг.',
//     svgUrl: '/maps/fragments/base.svg', // один и тот же файл можно переиспользовать для разных лет
//     territories: [
//       {
//         id: 'suntar-1850',           // синтетический id района — свой на каждый год
//         name: 'Сунтарский улус',
//         color: '#C68958',
//         fragments: ['frag-014', 'frag-015', 'frag-016'], // район из трёх фрагментов файла
//         info: { summary: '...', facts: [{ label: 'Округ', value: '...' }] },
//       },
//     ],
//   },
// }
//
// Если в каком-то году границы реально другие (не просто перегруппировка
// фрагментов, а другая территория) — для него подключается свой отдельный
// svgUrl со своим набором фрагментов; остальной код менять не нужно.

export const YEARS = [
  1760, 1783, 1801, 1804, 1816, 1832, 1835, 1836, 1841, 1846, 1893, 1894, 1899, 1902, 1906, 1908,
  1910, 1913, 1914, 1915, 1917, 1920, 1923, 1930, 1932, 1934, 1947, 1954, 1956, 1960, 1963, 1966,
  1967, 1973, 1975, 1977, 1980, 1992, 2003, 2026,
];
export const EXTERNAL_YEARS = [1760, 1899, 1930, 1963, 1966, 1992, 2026];
export const INTERNAL_YEARS = [
  1760, 1816, 1832, 1835, 1836, 1841, 1846, 1893, 1894, 1899, 1902, 1906, 1908, 1910, 1913, 1914,
  1915, 1917, 1920, 1923, 1930, 1932, 1934, 1947, 1954, 1956, 1960, 1963, 1966, 1967, 1973, 1975,
  1977, 1980, 1992, 2003, 2026,
];

const PLACEHOLDER_D =
  'M 500,180 L 700,150 L 900,170 L 1000,260 L 980,380 L 900,470 L 750,510 L 600,480 L 500,400 L 460,300 Z';

// --- Общая геометрия для лет с идентичным составом фрагментов ---
// (границы физически не менялись между этими годами — общий список
// не копируется, а разделяется, чтобы правка/опечатка чинилась в одном месте)
const FRAGMENTS_1832 = {
  'i-жарханский': ['frag-002', 'frag-003', 'frag-021', 'frag-026'],
  'i-бордонский': ['frag-020', 'frag-025', 'frag-027', 'frag-028', 'frag-030', 'frag-033'],
  хоринский: ['frag-016', 'frag-017', 'frag-019'],
  кангаласский: ['frag-018', 'frag-022'],
  кюкяйский: ['frag-023'],
  'iii-жарханский': [
    'frag-004',
    'frag-012',
    'frag-013',
    'frag-015',
    'frag-029',
    'frag-031',
    'frag-032',
    'frag-034',
  ],
  'ii-бордонский': ['frag-006', 'frag-014'],
  'ii-жарханский': ['frag-001', 'frag-007', 'frag-008', 'frag-010', 'frag-024'],
  нахарский: ['frag-005'],
  нерюктяйский: ['frag-009', 'frag-011'],
};

const FRAGMENTS_1835__37 = {
  'i-жарханский': ['frag-021'],
  'i-жарханский-2': ['frag-003'],
  тюбяйский: ['frag-002', 'frag-026'],
  'i-бордонский': ['frag-020', 'frag-025', 'frag-027', 'frag-028', 'frag-030', 'frag-033'],
  хоринский: ['frag-016', 'frag-017', 'frag-019'],
  кангаласский: ['frag-018', 'frag-022'],
  кюкяйский: ['frag-023'],
  'iii-жарханский': [
    'frag-004',
    'frag-012',
    'frag-013',
    'frag-015',
    'frag-029',
    'frag-031',
    'frag-032',
    'frag-034',
  ],
  'ii-бордонский': ['frag-006', 'frag-014'],
  'ii-жарханский': ['frag-001', 'frag-007', 'frag-008', 'frag-010', 'frag-024'],
  нахарский: ['frag-005'],
  'i-нерюктяйский': ['frag-009'],
  торбоховский: ['frag-011'],
};

const FRAGMENTS_1930 = {
  бутукайский: ['frag-021'],
  'тюбяй-жарханский': ['frag-003'],
  тюбяйский: ['frag-002', 'frag-026'],
  'ii-нерюктяйский': ['frag-025'],
  чакырский: ['frag-030'],
  'i-бордонский': ['frag-028'],
  эльгяйский: ['frag-027'],
  'iii-бордонский': ['frag-020'],
  чуукаар: ['frag-033'],
  хоринский: ['frag-017'],
  омотский: ['frag-016', 'frag-019'],
  кангаласский: ['frag-018'],
  мочусинский: ['frag-022'],
  кюкяйский: ['frag-023'],
  сунтарский: ['frag-004', 'frag-015', 'frag-029', 'frag-031', 'frag-032'],
  хаданский: ['frag-012', 'frag-013'],
  бакамдинский: ['frag-034'],
  'ii-бордонский': ['frag-006', 'frag-014'],
  арылахский: ['frag-007'],
  'ii-жарханский': ['frag-001', 'frag-024'],
  'верхне-меитский': ['frag-010'],
  вилючанский: ['frag-008'],
  нахарский: ['frag-005'],
  'i-нерюктяйский': ['frag-009'],
  торбоховский: ['frag-011'],
};

const FRAGMENTS_1934 = {
  бутукайский: ['frag-021'],
  'тюбяй-жарханский': ['frag-003'],
  милякинкий: ['frag-002'],
  тюбяйский: ['frag-026'],
  'ii-нерюктяйский': ['frag-025'],
  чакырский: ['frag-030'],
  'i-бордонский': ['frag-027', 'frag-028'],
  'iii-бордонский': ['frag-020'],
  'разделен-между-ii-жарханским-арылахским-и-тойбохойским': ['frag-033'],
  хоринский: ['frag-016', 'frag-017'],
  кангаласский: ['frag-018', 'frag-019'],
  мочусинский: ['frag-022'],
  кюкяйский: ['frag-023'],
  сунтарский: ['frag-015', 'frag-029', 'frag-031', 'frag-032'],
  хаданский: ['frag-013'],
  илимнирский: ['frag-012'],
  'разделен-между-нахаринским-куокунинским-тойбохойским-и-арылахским': ['frag-034'],
  'ii-бордонский': ['frag-006', 'frag-014'],
  арылахский: ['frag-007'],
  аллагинский: ['frag-004'],
  'ii-жарханский': ['frag-001', 'frag-024'],
  'верхне-меитский': ['frag-010'],
  вилючанский: ['frag-008'],
  нахарский: ['frag-005'],
  куокунинский: ['frag-009'],
  тойбохойский: ['frag-011'],
};

const FRAGMENTS_1956 = {
  шеинский: ['frag-002', 'frag-003', 'frag-021', 'frag-025', 'frag-026'],
  кюндяинский: ['frag-030'],
  эльгяйский: ['frag-016', 'frag-017', 'frag-020', 'frag-027', 'frag-028', 'frag-033'],
  кутанинский: ['frag-018', 'frag-019', 'frag-022', 'frag-023'],
  сунтарский: ['frag-015', 'frag-029', 'frag-031', 'frag-032'],
  хаданский: ['frag-012', 'frag-013', 'frag-034'],
  'ii-бордонский': ['frag-006', 'frag-014'],
  'арылахский-присоедтеррсовраллагинского-сымалаах': ['frag-004', 'frag-007'],
  'ii-жарханский': ['frag-001', 'frag-024'],
  вилючанский: ['frag-008', 'frag-010'],
  крестяхский: ['frag-005', 'frag-009'],
  тойбохойский: ['frag-011'],
};

export const ATLAS_BY_YEAR = {
  1760: {
    internal: {
      title: 'Верхневилюйское комиссарство (зимовье)', // TODO: заменить на реальное
      period: '1760 гг.',
      svgUrl: '/maps/main/main3.svg',
      territories: [
        {
          id: 'raion-02',
          name: 'Район 2',
          color: '#C3A6BA',
          fragments: ['frag-002'],
        },
        {
          id: 'raion-04',
          name: 'Район 4',
          color: '#87A4A8',
          fragments: ['frag-005'],
        },
        {
          id: 'raion-05',
          name: 'Район 5',
          color: '#D6CC70',
          fragments: ['frag-006'],
        },
        {
          id: 'raion-08',
          name: 'Район 8',
          color: '#956192',
          fragments: ['frag-009'],
        },
        {
          id: 'raion-09',
          name: 'Район 9',
          color: '#6B9194',
          fragments: ['frag-010', 'frag-008', 'frag-007', 'frag-004', 'frag-001'],
        },
        {
          id: 'raion-10',
          name: 'Район 10',
          color: '#9F9190',
          fragments: ['frag-011'],
        },
        {
          id: 'raion-11',
          name: 'Район 11',
          color: '#ABBEC1',
          fragments: ['frag-012', 'frag-013', 'frag-020', 'frag-033', 'frag-024'],
        },
        {
          id: 'raion-12',
          name: 'Район 12',
          color: '#ECAA6D',
          fragments: ['frag-014'],
        },
        {
          id: 'raion-13',
          name: 'Район 13',
          color: '#AC8681',
          fragments: ['frag-015'],
        },
        {
          id: 'raion-14',
          name: 'Район 14',
          color: '#DBB079',
          fragments: ['frag-016', 'frag-017'],
        },
        {
          id: 'raion-15',
          name: 'Район 15',
          color: '#446668',
          fragments: ['frag-018', 'frag-019'],
        },
        {
          id: 'raion-17',
          name: 'Район 17',
          color: '#BDB268',
          fragments: ['frag-022', 'frag-023'],
        },
        {
          id: 'raion-19',
          name: 'Район 19',
          color: '#BE9B47',
          fragments: ['frag-025', 'frag-026', 'frag-003', 'frag-021'],
        },
        {
          id: 'raion-20',
          name: 'Район 20',
          color: '#D16F52',
          fragments: ['frag-027', 'frag-028'],
        },
        {
          id: 'raion-21',
          name: 'Район 21',
          color: '#C7C4E2',
          fragments: ['frag-029'],
        },
        {
          id: 'raion-22',
          name: 'Район 22',
          color: '#B78DA4',
          fragments: ['frag-030'],
        },
        {
          id: 'raion-23',
          name: 'Район 23',
          color: '#87AB8F',
          fragments: ['frag-031'],
        },
        {
          id: 'raion-24',
          name: 'Район 24',
          color: '#B2A091',
          fragments: ['frag-032'],
        },
        {
          id: 'raion-25',
          name: 'Район 25',
          color: '#C68958',
          fragments: ['frag-034'],
        },
      ],
    },
    external: {
      title: 'Верхневилюйское комиссарство (зимовье)',
      period: '1760 гг.',
      svgUrl: '/maps/external/1760.svg',
      territories: [
        {
          id: '1760-external',
          name: 'Верхневилюйское комиссарство (зимовье)',
        },
      ],
    },
  },
  1816: {
    internal: {
      title: 'Верхневилюйское комиссарство',
      period: '1816 гг.',
      svgUrl: '/maps/main/main3.svg',
      territories: [
        {
          id: 'i-жарханский',
          name: 'I Жарханский',
          color: '#7696FF',
          fragments: ['frag-003', 'frag-021', 'frag-025', 'frag-026'],
          info: {
            summary: 'Урочище Сорохтоох',
          },
        },
        {
          id: 'i-бордонский',
          name: 'I Бордонский',
          color: '#FF9776',
          fragments: ['frag-002', 'frag-020', 'frag-027', 'frag-028', 'frag-030', 'frag-033'],
          info: {
            summary: 'Урочище Эльяй',
          },
        },
        {
          id: 'хоринский',
          name: 'Хоринский',
          color: '#78C643',
          fragments: ['frag-016', 'frag-017', 'frag-019'],
        },
        {
          id: 'кангаласский',
          name: 'Кангаласский',
          color: '#B597BD',
          fragments: ['frag-018', 'frag-022', 'frag-023'],
          info: {
            summary: 'Урочище Сасар',
          },
        },
        {
          id: 'iii-жарханский',
          name: 'III Жарханский',
          color: '#FFDD75',
          fragments: [
            'frag-004',
            'frag-012',
            'frag-013',
            'frag-015',
            'frag-029',
            'frag-031',
            'frag-032',
            'frag-034',
          ],
          info: {
            summary: 'Урочище Ольгухтах',
          },
        },
        {
          id: 'ii-бордонский',
          name: 'II Бордонский',
          color: '#99FFB8',
          fragments: ['frag-006', 'frag-014'],
          info: {
            summary: 'Урочище Имсы',
          },
        },
        {
          id: 'ii-жарханский',
          name: 'II Жарханский',
          color: '#E79FA0',
          fragments: ['frag-001', 'frag-007', 'frag-008', 'frag-010', 'frag-024'],
          info: {
            summary: 'Урочище Кубалах',
          },
        },
        {
          id: 'нахарский',
          name: 'Нахарский',
          color: '#B1A43F',
          fragments: ['frag-005'],
          info: {
            summary: 'Урочище Хомустах',
          },
        },
        {
          id: 'нерюктяйский',
          name: 'Нерюктяйский',
          color: '#CCEBFF',
          fragments: ['frag-009', 'frag-011'],
          info: {
            summary: 'Урочище Тенкя',
          },
        },
      ],
    },
  },
  1832: {
    internal: {
      title: 'Верхневилюйское комиссарство',
      period: '1832 гг.',
      svgUrl: '/maps/main/main3.svg',
      territories: [
        {
          id: 'i-жарханский',
          name: 'I Жарханский',
          color: '#7696FF',
          fragments: FRAGMENTS_1832['i-жарханский'],
          info: {
            summary: 'Урочище Сорохтоох',
          },
        },
        {
          id: 'i-бордонский',
          name: 'I Бордонский',
          color: '#FF9776',
          fragments: FRAGMENTS_1832['i-бордонский'],
          info: {
            summary: 'Урочище Эльяй',
          },
        },
        {
          id: 'хоринский',
          name: 'Хоринский',
          color: '#78C643',
          fragments: FRAGMENTS_1832['хоринский'],
        },
        {
          id: 'кангаласский',
          name: 'Кангаласский',
          color: '#B597BD',
          fragments: FRAGMENTS_1832['кангаласский'],
        },
        {
          id: 'кюкяйский',
          name: 'Кюкяйский',
          color: '#FFDD75',
          fragments: FRAGMENTS_1832['кюкяйский'],
        },
        {
          id: 'iii-жарханский',
          name: 'III Жарханский',
          color: '#99FFB8',
          fragments: FRAGMENTS_1832['iii-жарханский'],
          info: {
            summary: 'Урочище Ольгухтах',
          },
        },
        {
          id: 'ii-бордонский',
          name: 'II Бордонский',
          color: '#E79FA0',
          fragments: FRAGMENTS_1832['ii-бордонский'],
          info: {
            summary: 'Урочище Имсы',
          },
        },
        {
          id: 'ii-жарханский',
          name: 'II Жарханский',
          color: '#B1A43F',
          fragments: FRAGMENTS_1832['ii-жарханский'],
          info: {
            summary: 'Урочище Кубалах',
          },
        },
        {
          id: 'нахарский',
          name: 'Нахарский',
          color: '#CCEBFF',
          fragments: FRAGMENTS_1832['нахарский'],
          info: {
            summary: 'Урочище Хомустах',
          },
        },
        {
          id: 'нерюктяйский',
          name: 'Нерюктяйский',
          color: '#DDCCFF',
          fragments: FRAGMENTS_1832['нерюктяйский'],
          info: {
            summary: 'Урочище Тенкя',
          },
        },
      ],
    },
  },
  1835: {
    internal: {
      title: 'Верхневилюйское комиссарство',
      period: '1835 гг.',
      svgUrl: '/maps/main/main3.svg',
      territories: [
        {
          id: 'i-жарханский',
          name: 'I Жарханский',
          color: '#7696FF',
          fragments: FRAGMENTS_1832['i-жарханский'],
        },
        {
          id: 'i-бордонский',
          name: 'I Бордонский',
          color: '#FF9776',
          fragments: FRAGMENTS_1832['i-бордонский'],
          info: {
            summary: 'Урочище Эльяй',
          },
        },
        {
          id: 'хоринский',
          name: 'Хоринский',
          color: '#78C643',
          fragments: FRAGMENTS_1832['хоринский'],
        },
        {
          id: 'кангаласский',
          name: 'Кангаласский',
          color: '#B597BD',
          fragments: FRAGMENTS_1832['кангаласский'],
        },
        {
          id: 'кюкяйский',
          name: 'Кюкяйский',
          color: '#FFDD75',
          fragments: FRAGMENTS_1832['кюкяйский'],
        },
        {
          id: 'iii-жарханский',
          name: 'III Жарханский',
          color: '#99FFB8',
          fragments: FRAGMENTS_1832['iii-жарханский'],
          info: {
            summary: 'Урочище Ольгухтах',
          },
        },
        {
          id: 'ii-бордонский',
          name: 'II Бордонский',
          color: '#E79FA0',
          fragments: FRAGMENTS_1832['ii-бордонский'],
          info: {
            summary: 'Урочище Имсы',
          },
        },
        {
          id: 'ii-жарханский',
          name: 'II Жарханский',
          color: '#B1A43F',
          fragments: FRAGMENTS_1832['ii-жарханский'],
          info: {
            summary: 'Урочище Кубалах',
          },
        },
        {
          id: 'нахарский',
          name: 'Нахарский',
          color: '#CCEBFF',
          fragments: FRAGMENTS_1832['нахарский'],
          info: {
            summary: 'Урочище Хомустах',
          },
        },
        {
          id: 'нерюктяйский',
          name: 'Нерюктяйский',
          color: '#DDCCFF',
          fragments: FRAGMENTS_1832['нерюктяйский'],
          info: {
            summary: 'Урочище Тенкя',
          },
        },
      ],
    },
  },
  1836: {
    internal: {
      title: 'Верхневилюйское комиссарство',
      period: '1835-37 гг.',
      svgUrl: '/maps/main/main3.svg',
      territories: [
        {
          id: 'i-жарханский',
          name: 'Кугдарский',
          color: '#7696FF',
          fragments: FRAGMENTS_1835__37['i-жарханский'],
        },
        {
          id: 'i-жарханский-2',
          name: '3 Жарханский',
          color: '#FF9776',
          fragments: FRAGMENTS_1835__37['i-жарханский-2'],
        },
        {
          id: 'тюбяйский',
          name: 'Тюбяйский',
          color: '#78C643',
          fragments: FRAGMENTS_1835__37['тюбяйский'],
        },
        {
          id: 'i-бордонский',
          name: 'I Бордонский',
          color: '#B597BD',
          fragments: FRAGMENTS_1835__37['i-бордонский'],
          info: {
            summary: 'Урочище Эльяй',
          },
        },
        {
          id: 'хоринский',
          name: 'Хоринский',
          color: '#FFDD75',
          fragments: FRAGMENTS_1835__37['хоринский'],
        },
        {
          id: 'кангаласский',
          name: 'Кангаласский',
          color: '#99FFB8',
          fragments: FRAGMENTS_1835__37['кангаласский'],
        },
        {
          id: 'кюкяйский',
          name: 'Кюкяйский',
          color: '#E79FA0',
          fragments: FRAGMENTS_1835__37['кюкяйский'],
        },
        {
          id: 'iii-жарханский',
          name: 'III Жарханский',
          color: '#B1A43F',
          fragments: FRAGMENTS_1835__37['iii-жарханский'],
          info: {
            summary: 'Урочище Ольгухтах',
          },
        },
        {
          id: 'ii-бордонский',
          name: 'II Бордонский',
          color: '#CCEBFF',
          fragments: FRAGMENTS_1835__37['ii-бордонский'],
          info: {
            summary: 'Урочище Имсы',
          },
        },
        {
          id: 'ii-жарханский',
          name: 'II Жарханский',
          color: '#DDCCFF',
          fragments: FRAGMENTS_1835__37['ii-жарханский'],
          info: {
            summary: 'Урочище Кубалах',
          },
        },
        {
          id: 'нахарский',
          name: 'Нахарский',
          color: '#97AEBC',
          fragments: FRAGMENTS_1835__37['нахарский'],
          info: {
            summary: 'Урочище Хомустах',
          },
        },
        {
          id: 'i-нерюктяйский',
          name: 'I Нерюктяйский',
          color: '#C68958',
          fragments: FRAGMENTS_1835__37['i-нерюктяйский'],
        },
        {
          id: 'торбоховский',
          name: 'Торбоховский',
          color: '#6B9194',
          fragments: FRAGMENTS_1835__37['торбоховский'],
        },
      ],
    },
  },
  1841: {
    internal: {
      title: 'Верхневилюйское комиссарство',
      period: '1841 гг.',
      svgUrl: '/maps/main/main3.svg',
      territories: [
        {
          id: 'i-жарханский',
          name: 'Кугдарский',
          color: '#7696FF',
          fragments: FRAGMENTS_1835__37['i-жарханский'],
        },
        {
          id: 'i-жарханский-2',
          name: '3 Жарханский',
          color: '#FF9776',
          fragments: FRAGMENTS_1835__37['i-жарханский-2'],
        },
        {
          id: 'тюбяйский',
          name: 'Тюбяйский',
          color: '#78C643',
          fragments: FRAGMENTS_1835__37['тюбяйский'],
        },
        {
          id: 'i-бордонский',
          name: 'I Бордонский',
          color: '#B597BD',
          fragments: FRAGMENTS_1835__37['i-бордонский'],
          info: {
            summary: 'Урочище Эльяй',
          },
        },
        {
          id: 'хоринский',
          name: 'Хоринский',
          color: '#FFDD75',
          fragments: FRAGMENTS_1835__37['хоринский'],
        },
        {
          id: 'кангаласский',
          name: 'Кангаласский',
          color: '#99FFB8',
          fragments: FRAGMENTS_1835__37['кангаласский'],
        },
        {
          id: 'кюкяйский',
          name: 'Кюкяйский',
          color: '#E79FA0',
          fragments: FRAGMENTS_1835__37['кюкяйский'],
        },
        {
          id: 'iii-жарханский',
          name: 'III Жарханский',
          color: '#B1A43F',
          fragments: FRAGMENTS_1835__37['iii-жарханский'],
          info: {
            summary: 'Урочище Ольгухтах',
          },
        },
        {
          id: 'ii-бордонский',
          name: 'II Бордонский',
          color: '#CCEBFF',
          fragments: FRAGMENTS_1835__37['ii-бордонский'],
          info: {
            summary: 'Урочище Имсы',
          },
        },
        {
          id: 'ii-жарханский',
          name: 'II Жарханский',
          color: '#DDCCFF',
          fragments: FRAGMENTS_1835__37['ii-жарханский'],
          info: {
            summary: 'Урочище Кубалах',
          },
        },
        {
          id: 'нахарский',
          name: 'Нахарский',
          color: '#97AEBC',
          fragments: FRAGMENTS_1835__37['нахарский'],
          info: {
            summary: 'Урочище Хомустах',
          },
        },
        {
          id: 'i-нерюктяйский',
          name: 'I Нерюктяйский',
          color: '#C68958',
          fragments: FRAGMENTS_1835__37['i-нерюктяйский'],
        },
        {
          id: 'торбоховский',
          name: 'Торбоховский',
          color: '#6B9194',
          fragments: FRAGMENTS_1835__37['торбоховский'],
        },
      ],
    },
  },
  1846: {
    internal: {
      title: 'Верхневилюйское комиссарство',
      period: '1846 гг.',
      svgUrl: '/maps/main/main3.svg',
      territories: [
        {
          id: 'i-жарханский',
          name: 'Кугдарский',
          color: '#7696FF',
          fragments: ['frag-021'],
        },
        {
          id: 'i-жарханский-2',
          name: '3 Жарханский',
          color: '#FF9776',
          fragments: ['frag-003'],
        },
        {
          id: 'тюбяйский',
          name: 'Тюбяйский',
          color: '#78C643',
          fragments: ['frag-002', 'frag-026'],
        },
        {
          id: 'ii-нерюктяйский',
          name: 'II Нерюктяйский',
          color: '#B597BD',
          fragments: ['frag-025'],
        },
        {
          id: 'i-бордонский',
          name: 'I Бордонский',
          color: '#FFDD75',
          fragments: ['frag-020', 'frag-027', 'frag-028', 'frag-030', 'frag-033'],
        },
        {
          id: 'хоринский',
          name: 'Хоринский',
          color: '#99FFB8',
          fragments: ['frag-016', 'frag-017', 'frag-019'],
        },
        {
          id: 'кангаласский',
          name: 'Кангаласский',
          color: '#E79FA0',
          fragments: ['frag-018', 'frag-022'],
        },
        {
          id: 'кюкяйский',
          name: 'Кюкяйский',
          color: '#B1A43F',
          fragments: ['frag-023'],
        },
        {
          id: 'iii-жарханский',
          name: 'III Жарханский',
          color: '#CCEBFF',
          fragments: [
            'frag-004',
            'frag-012',
            'frag-013',
            'frag-015',
            'frag-029',
            'frag-031',
            'frag-032',
            'frag-034',
          ],
          info: {
            summary: 'Урочище Ольгухтах',
          },
        },
        {
          id: 'ii-бордонский',
          name: 'II Бордонский',
          color: '#DDCCFF',
          fragments: ['frag-006', 'frag-014'],
          info: {
            summary: 'Урочище Имсы',
          },
        },
        {
          id: 'ii-жарханский',
          name: 'II Жарханский',
          color: '#97AEBC',
          fragments: ['frag-001', 'frag-007', 'frag-008', 'frag-010', 'frag-024'],
          info: {
            summary: 'Урочище Кубалах',
          },
        },
        {
          id: 'нахарский',
          name: 'Нахарский',
          color: '#C68958',
          fragments: ['frag-005'],
          info: {
            summary: 'Урочище Хомустах',
          },
        },
        {
          id: 'i-нерюктяйский',
          name: 'I Нерюктяйский',
          color: '#6B9194',
          fragments: ['frag-009'],
        },
        {
          id: 'торбоховский',
          name: 'Торбоховский',
          color: '#9F9190',
          fragments: ['frag-011'],
        },
      ],
    },
  },
  1893: {
    internal: {
      title: 'Верхневилюйское комиссарство',
      period: '1893 гг.',
      svgUrl: '/maps/main/main3.svg',
      territories: [
        {
          id: 'i-жарханский',
          name: 'Бутукайский',
          color: '#7696FF',
          fragments: ['frag-021'],
        },
        {
          id: 'i-жарханский-2',
          name: '3 Жарханский',
          color: '#FF9776',
          fragments: ['frag-003'],
        },
        {
          id: 'тюбяйский',
          name: 'Тюбяйский',
          color: '#78C643',
          fragments: ['frag-002', 'frag-026'],
        },
        {
          id: 'ii-нерюктяйский',
          name: 'II Нерюктяйский',
          color: '#B597BD',
          fragments: ['frag-025'],
        },
        {
          id: 'i-бордонский',
          name: 'I Бордонский',
          color: '#FFDD75',
          fragments: ['frag-027', 'frag-028', 'frag-030'],
        },
        {
          id: 'iii-бордонский',
          name: 'III Бордонский',
          color: '#99FFB8',
          fragments: ['frag-020', 'frag-033'],
          info: {
            summary:
              'Выделился в отдельный наслег в 1893 году из Тюбя-Ороховского, Чукарского и Тойбохойского родов I Бордонского наслега.',
          },
        },
        {
          id: 'хоринский',
          name: 'Хоринский',
          color: '#E79FA0',
          fragments: ['frag-016', 'frag-017', 'frag-019'],
        },
        {
          id: 'кангаласский',
          name: 'Кангаласский',
          color: '#B1A43F',
          fragments: ['frag-018', 'frag-022'],
        },
        {
          id: 'кюкяйский',
          name: 'Кюкяйский',
          color: '#CCEBFF',
          fragments: ['frag-023'],
        },
        {
          id: 'iii-жарханский',
          name: 'III Жарханский',
          color: '#DDCCFF',
          fragments: [
            'frag-004',
            'frag-012',
            'frag-013',
            'frag-015',
            'frag-029',
            'frag-031',
            'frag-032',
            'frag-034',
          ],
          info: {
            summary: 'Урочище Ольгухтах',
          },
        },
        {
          id: 'ii-бордонский',
          name: 'II Бордонский',
          color: '#97AEBC',
          fragments: ['frag-006', 'frag-014'],
          info: {
            summary: 'Урочище Имсы',
          },
        },
        {
          id: 'ii-жарханский',
          name: 'II Жарханский',
          color: '#C68958',
          fragments: ['frag-001', 'frag-007', 'frag-008', 'frag-010', 'frag-024'],
          info: {
            summary: 'Урочище Кубалах',
          },
        },
        {
          id: 'нахарский',
          name: 'Нахарский',
          color: '#6B9194',
          fragments: ['frag-005'],
          info: {
            summary: 'Урочище Хомустах',
          },
        },
        {
          id: 'i-нерюктяйский',
          name: 'I Нерюктяйский',
          color: '#9F9190',
          fragments: ['frag-009'],
        },
        {
          id: 'торбоховский',
          name: 'Торбоховский',
          color: '#ABBEC1',
          fragments: ['frag-011'],
        },
      ],
    },
  },
  1894: {
    internal: {
      title: 'Верхневилюйское комиссарство',
      period: '1894 гг.',
      svgUrl: '/maps/main/main3.svg',
      territories: [
        {
          id: 'i-жарханский',
          name: 'Бутукайский',
          color: '#7696FF',
          fragments: ['frag-021'],
        },
        {
          id: 'i-жарханский-2',
          name: '3 Жарханский',
          color: '#FF9776',
          fragments: ['frag-003'],
        },
        {
          id: 'тюбяйский',
          name: 'Тюбяйский',
          color: '#78C643',
          fragments: ['frag-002', 'frag-026'],
        },
        {
          id: 'ii-нерюктяйский',
          name: 'II Нерюктяйский',
          color: '#B597BD',
          fragments: ['frag-025'],
        },
        {
          id: 'i-бордонский',
          name: 'I Бордонский',
          color: '#FFDD75',
          fragments: ['frag-027', 'frag-028', 'frag-030'],
        },
        {
          id: 'iii-бордонский',
          name: 'III Бордонский',
          color: '#99FFB8',
          fragments: ['frag-020', 'frag-033'],
          info: {
            summary:
              'Выделился в отдельный наслег в 1893 году из Тюбя-Ороховского, Чукарского и Тойбохойского родов I Бордонского наслега.',
          },
        },
        {
          id: 'хоринский',
          name: 'Хоринский',
          color: '#E79FA0',
          fragments: ['frag-016', 'frag-017', 'frag-019'],
        },
        {
          id: 'кангаласский',
          name: 'Кангаласский',
          color: '#B1A43F',
          fragments: ['frag-018', 'frag-022'],
        },
        {
          id: 'кюкяйский',
          name: 'Кюкяйский',
          color: '#CCEBFF',
          fragments: ['frag-023'],
        },
        {
          id: 'iii-жарханский',
          name: 'III Жарханский',
          color: '#DDCCFF',
          fragments: [
            'frag-004',
            'frag-012',
            'frag-013',
            'frag-015',
            'frag-029',
            'frag-031',
            'frag-032',
            'frag-034',
          ],
          info: {
            summary: 'Урочище Ольгухтах',
          },
        },
        {
          id: 'ii-бордонский',
          name: 'II Бордонский',
          color: '#97AEBC',
          fragments: ['frag-006', 'frag-014'],
          info: {
            summary: 'Урочище Имсы',
          },
        },
        {
          id: 'ii-жарханский',
          name: 'II Жарханский',
          color: '#C68958',
          fragments: ['frag-001', 'frag-007', 'frag-024'],
        },
        {
          id: 'меитский',
          name: 'Меитский',
          color: '#6B9194',
          fragments: ['frag-008', 'frag-010'],
        },
        {
          id: 'нахарский',
          name: 'Нахарский',
          color: '#9F9190',
          fragments: ['frag-005'],
          info: {
            summary: 'Урочище Хомустах',
          },
        },
        {
          id: 'i-нерюктяйский',
          name: 'I Нерюктяйский',
          color: '#ABBEC1',
          fragments: ['frag-009'],
        },
        {
          id: 'торбоховский',
          name: 'Торбоховский',
          color: '#956192',
          fragments: ['frag-011'],
        },
      ],
    },
  },
  1899: {
    external: {
      title: 'Хочинский и Сунтарский улус Вилюйского округа',
      period: '1899 гг.',
      svgUrl: '/maps/external/1899.svg',
      territories: [
        {
          id: '1760-external-suntarski',
          name: 'Сунтарский улус',
          info: {
            summary:
              'Улус Вилюйского округа, выделившийся из более крупного административного деления к концу XIX века. Занимал восточную часть современного Сунтарского района.',
            facts: [
              { label: 'Округ', value: 'Вилюйский округ' },
              { label: 'Статус в 1899 г.', value: 'Улус' },
            ],
          },
        },
        {
          id: '1760-external-hochinski',
          name: 'Хочинский улус',
          info: {
            summary:
              'Западный сосед Сунтарского улуса, занимал территорию по левобережью в верховьях бассейна. К середине XX века вошёл в состав укрупнённого Сунтарского района.',
            facts: [
              { label: 'Округ', value: 'Вилюйский округ' },
              { label: 'Статус в 1899 г.', value: 'Улус' },
            ],
          },
        },
      ],
    },
    internal: {
      title: 'Хочинский и Сунтарский улус Вилюйского округа',
      period: '1899 гг.',
      svgUrl: '/maps/main/main3.svg',
      territories: [
        {
          id: 'бутукайский',
          name: 'Бутукайский',
          color: '#7696FF',
          fragments: ['frag-021'],
        },
        {
          id: 'тюбяйский',
          name: 'Тюбяйский',
          color: '#FF9776',
          fragments: ['frag-002', 'frag-003', 'frag-026'],
        },
        {
          id: 'ii-нерюктяйский',
          name: 'II Нерюктяйский',
          color: '#78C643',
          fragments: ['frag-025'],
        },
        {
          id: 'i-бордонский',
          name: 'I Бордонский',
          color: '#B597BD',
          fragments: ['frag-027', 'frag-028', 'frag-030'],
        },
        {
          id: 'iii-бордонский',
          name: 'III Бордонский',
          color: '#FFDD75',
          fragments: ['frag-020', 'frag-033'],
          info: {
            summary:
              'Выделился в отдельный наслег в 1893 году из Тюбя-Ороховского, Чукарского и Тойбохойского родов I Бордонского наслега.',
          },
        },
        {
          id: 'хоринский',
          name: 'Хоринский',
          color: '#99FFB8',
          fragments: ['frag-016', 'frag-017', 'frag-019'],
        },
        {
          id: 'кангаласский',
          name: 'Кангаласский',
          color: '#E79FA0',
          fragments: ['frag-018', 'frag-022'],
        },
        {
          id: 'кюкяйский',
          name: 'Кюкяйский',
          color: '#B1A43F',
          fragments: ['frag-023'],
        },
        {
          id: 'сунтарский',
          name: 'Сунтарский',
          color: '#CCEBFF',
          fragments: ['frag-004', 'frag-015', 'frag-029', 'frag-031', 'frag-032'],
          info: {
            summary: 'Образован в 1898 году из родов Сунтар-Абага, Сылай, Павлов и Айдага.',
          },
        },
        {
          id: 'ново-александровская',
          name: 'Ново-Александровская',
          color: '#DDCCFF',
          fragments: ['frag-013'],
          info: {
            summary:
              'Отдельное башкирское общество (не якутский наслег) — деревня Ново-Александровская.',
          },
        },
        {
          id: 'хаданский',
          name: 'Хаданский',
          color: '#97AEBC',
          fragments: ['frag-012'],
          info: {
            summary: 'Образован в 1898 году из родов Хадан, Карамда и Бордон.',
          },
        },
        {
          id: 'бакамдинский',
          name: 'Бакамдинский',
          color: '#C68958',
          fragments: ['frag-034'],
          info: {
            summary:
              'Образован в 1898 году из родов Бакамда, Дунай и Молджой. 14 октября 1934 года был разделён между Куокунинским, Тойбохойским и Нахаринским наслегами.',
          },
        },
        {
          id: 'ii-бордонский',
          name: 'II Бордонский',
          color: '#6B9194',
          fragments: ['frag-006', 'frag-014'],
        },
        {
          id: 'ii-жарханский',
          name: 'II Жарханский',
          color: '#9F9190',
          fragments: ['frag-001', 'frag-007', 'frag-024'],
        },
        {
          id: 'меитский',
          name: 'Меитский',
          color: '#ABBEC1',
          fragments: ['frag-008', 'frag-010'],
        },
        {
          id: 'нахарский',
          name: 'Нахарский',
          color: '#956192',
          fragments: ['frag-005'],
        },
        {
          id: 'i-нерюктяйский',
          name: 'I Нерюктяйский',
          color: '#D4A5A5',
          fragments: ['frag-009'],
        },
        {
          id: 'торбоховский',
          name: 'Торбоховский',
          color: '#8FBC8F',
          fragments: ['frag-011'],
        },
      ],
    },
  },
  1902: {
    internal: {
      title: 'Хочинский и Сунтарский улус Вилюйского округа',
      period: '1902-1903 гг.',
      svgUrl: '/maps/main/main3.svg',
      territories: [
        {
          id: 'бутукайский',
          name: 'Бутукайский',
          color: '#7696FF',
          fragments: ['frag-021'],
        },
        {
          id: 'тюбяй-жарханский',
          name: 'Тюбяй-Жарханский',
          color: '#FF9776',
          fragments: ['frag-003'],
          info: {
            summary:
              'Образован из Оюнского рода, части Батурского рода I Жарханского наслега и части Жуккоянского рода Тюбяйского наслега.',
          },
        },
        {
          id: 'тюбяйский',
          name: 'Тюбяйский',
          color: '#78C643',
          fragments: ['frag-002', 'frag-026'],
        },
        {
          id: 'ii-нерюктяйский',
          name: 'II Нерюктяйский',
          color: '#B597BD',
          fragments: ['frag-025'],
        },
        {
          id: 'i-бордонский',
          name: 'I Бордонский',
          color: '#FFDD75',
          fragments: ['frag-027', 'frag-028', 'frag-030'],
        },
        {
          id: 'iii-бордонский',
          name: 'III Бордонский',
          color: '#99FFB8',
          fragments: ['frag-020', 'frag-033'],
          info: {
            summary:
              'Выделился в отдельный наслег в 1893 году из Тюбя-Ороховского, Чукарского и Тойбохойского родов I Бордонского наслега.',
          },
        },
        {
          id: 'хоринский',
          name: 'Хоринский',
          color: '#E79FA0',
          fragments: ['frag-016', 'frag-017', 'frag-019'],
        },
        {
          id: 'кангаласский',
          name: 'Кангаласский',
          color: '#B1A43F',
          fragments: ['frag-018', 'frag-022'],
        },
        {
          id: 'кюкяйский',
          name: 'Кюкяйский',
          color: '#CCEBFF',
          fragments: ['frag-023'],
        },
        {
          id: 'сунтарский',
          name: 'Сунтарский',
          color: '#DDCCFF',
          fragments: ['frag-004', 'frag-015', 'frag-029', 'frag-031', 'frag-032'],
          info: {
            summary: 'Образован в 1898 году из родов Сунтар-Абага, Сылай, Павлов и Айдага.',
          },
        },
        {
          id: 'ново-александровская',
          name: 'Ново-Александровская',
          color: '#97AEBC',
          fragments: ['frag-013'],
          info: {
            summary:
              'Отдельное башкирское общество (не якутский наслег) — деревня Ново-Александровская.',
          },
        },
        {
          id: 'хаданский',
          name: 'Хаданский',
          color: '#C68958',
          fragments: ['frag-012'],
          info: {
            summary: 'Образован в 1898 году из родов Хадан, Карамда и Бордон.',
          },
        },
        {
          id: 'бакамдинский',
          name: 'Бакамдинский',
          color: '#6B9194',
          fragments: ['frag-034'],
          info: {
            summary:
              'Образован в 1898 году из родов Бакамда, Дунай и Молджой. 14 октября 1934 года был разделён между Куокунинским, Тойбохойским и Нахаринским наслегами.',
          },
        },
        {
          id: 'ii-бордонский',
          name: 'II Бордонский',
          color: '#9F9190',
          fragments: ['frag-006', 'frag-014'],
        },
        {
          id: 'ii-жарханский',
          name: 'II Жарханский',
          color: '#ABBEC1',
          fragments: ['frag-001', 'frag-007', 'frag-024'],
        },
        {
          id: 'меитский',
          name: 'Меитский',
          color: '#956192',
          fragments: ['frag-008', 'frag-010'],
        },
        {
          id: 'нахарский',
          name: 'Нахарский',
          color: '#D4A5A5',
          fragments: ['frag-005'],
        },
        {
          id: 'i-нерюктяйский',
          name: 'I Нерюктяйский',
          color: '#8FBC8F',
          fragments: ['frag-009'],
        },
        {
          id: 'торбоховский',
          name: 'Торбоховский',
          color: '#DAA520',
          fragments: ['frag-011'],
        },
      ],
    },
  },
  1906: {
    internal: {
      title: 'Хочинский и Сунтарский улус Вилюйского округа',
      period: '1906 гг.',
      svgUrl: '/maps/main/main3.svg',
      territories: [
        {
          id: 'бутукайский',
          name: 'Бутукайский',
          color: '#7696FF',
          fragments: ['frag-021'],
        },
        {
          id: 'тюбяй-жарханский',
          name: 'Тюбяй-Жарханский',
          color: '#FF9776',
          fragments: ['frag-003'],
          info: {
            summary:
              'Образован из Оюнского рода, части Батурского рода I Жарханского наслега и части Жуккоянского рода Тюбяйского наслега.',
          },
        },
        {
          id: 'тюбяйский',
          name: 'Тюбяйский',
          color: '#78C643',
          fragments: ['frag-002', 'frag-026'],
        },
        {
          id: 'ii-нерюктяйский',
          name: 'II Нерюктяйский',
          color: '#B597BD',
          fragments: ['frag-025'],
        },
        {
          id: 'i-бордонский',
          name: 'I Бордонский',
          color: '#FFDD75',
          fragments: ['frag-027', 'frag-028', 'frag-030'],
        },
        {
          id: 'iii-бордонский',
          name: 'III Бордонский',
          color: '#99FFB8',
          fragments: ['frag-020', 'frag-033'],
          info: {
            summary:
              'Выделился в отдельный наслег в 1893 году из Тюбя-Ороховского, Чукарского и Тойбохойского родов I Бордонского наслега.',
          },
        },
        {
          id: 'хоринский',
          name: 'Хоринский',
          color: '#E79FA0',
          fragments: ['frag-017'],
        },
        {
          id: 'кокоринский',
          name: 'Кокоринский',
          color: '#B1A43F',
          fragments: ['frag-016'],
        },
        {
          id: 'омотский',
          name: 'Омотский',
          color: '#CCEBFF',
          fragments: ['frag-019'],
        },
        {
          id: 'кангаласский',
          name: 'Кангаласский',
          color: '#DDCCFF',
          fragments: ['frag-018', 'frag-022'],
        },
        {
          id: 'кюкяйский',
          name: 'Кюкяйский',
          color: '#97AEBC',
          fragments: ['frag-023'],
        },
        {
          id: 'сунтарский',
          name: 'Сунтарский',
          color: '#C68958',
          fragments: ['frag-004', 'frag-015', 'frag-029', 'frag-031', 'frag-032'],
          info: {
            summary: 'Образован в 1898 году из родов Сунтар-Абага, Сылай, Павлов и Айдага.',
          },
        },
        {
          id: 'ново-александровка',
          name: 'Ново-Александровка',
          color: '#6B9194',
          fragments: ['frag-013'],
        },
        {
          id: 'хаданский',
          name: 'Хаданский',
          color: '#9F9190',
          fragments: ['frag-012'],
          info: {
            summary: 'Образован в 1898 году из родов Хадан, Карамда и Бордон.',
          },
        },
        {
          id: 'бакамдинский',
          name: 'Бакамдинский',
          color: '#ABBEC1',
          fragments: ['frag-034'],
          info: {
            summary:
              'Образован в 1898 году из родов Бакамда, Дунай и Молджой. 14 октября 1934 года был разделён между Куокунинским, Тойбохойским и Нахаринским наслегами.',
          },
        },
        {
          id: 'ii-бордонский',
          name: 'II Бордонский',
          color: '#956192',
          fragments: ['frag-006', 'frag-014'],
        },
        {
          id: 'ii-жарханский',
          name: 'II Жарханский',
          color: '#D4A5A5',
          fragments: ['frag-001', 'frag-007', 'frag-024'],
        },
        {
          id: 'меитский',
          name: 'Меитский',
          color: '#8FBC8F',
          fragments: ['frag-008', 'frag-010'],
        },
        {
          id: 'нахарский',
          name: 'Нахарский',
          color: '#DAA520',
          fragments: ['frag-005'],
        },
        {
          id: 'i-нерюктяйский',
          name: 'I Нерюктяйский',
          color: '#5F9EA0',
          fragments: ['frag-009'],
        },
        {
          id: 'торбоховский',
          name: 'Торбоховский',
          color: '#CD853F',
          fragments: ['frag-011'],
        },
      ],
    },
  },
  1908: {
    internal: {
      title: 'Хочинский и Сунтарский улус Вилюйского округа',
      period: '1908 гг.',
      svgUrl: '/maps/main/main3.svg',
      territories: [
        {
          id: 'бутукайский',
          name: 'Бутукайский',
          color: '#7696FF',
          fragments: ['frag-021'],
        },
        {
          id: 'тюбяй-жарханский',
          name: 'Тюбяй-Жарханский',
          color: '#FF9776',
          fragments: ['frag-003'],
          info: {
            summary:
              'Образован из Оюнского рода, части Батурского рода I Жарханского наслега и части Жуккоянского рода Тюбяйского наслега.',
          },
        },
        {
          id: 'тюбяйский',
          name: 'Тюбяйский',
          color: '#78C643',
          fragments: ['frag-002', 'frag-026'],
        },
        {
          id: 'ii-нерюктяйский',
          name: 'II Нерюктяйский',
          color: '#B597BD',
          fragments: ['frag-025'],
        },
        {
          id: 'i-бордонский',
          name: 'I Бордонский',
          color: '#FFDD75',
          fragments: ['frag-027', 'frag-028', 'frag-030'],
        },
        {
          id: 'iii-бордонский',
          name: 'III Бордонский',
          color: '#99FFB8',
          fragments: ['frag-020', 'frag-033'],
          info: {
            summary:
              'Выделился в отдельный наслег в 1893 году из Тюбя-Ороховского, Чукарского и Тойбохойского родов I Бордонского наслега.',
          },
        },
        {
          id: 'хоринский',
          name: 'Хоринский',
          color: '#E79FA0',
          fragments: ['frag-017'],
        },
        {
          id: 'кокоринский',
          name: 'Кокоринский',
          color: '#B1A43F',
          fragments: ['frag-016'],
        },
        {
          id: 'омотский',
          name: 'Омотский',
          color: '#CCEBFF',
          fragments: ['frag-019'],
        },
        {
          id: 'кангаласский',
          name: 'Кангаласский',
          color: '#DDCCFF',
          fragments: ['frag-018', 'frag-022'],
        },
        {
          id: 'кюкяйский',
          name: 'Кюкяйский',
          color: '#97AEBC',
          fragments: ['frag-023'],
        },
        {
          id: 'сунтарский',
          name: 'Сунтарский',
          color: '#C68958',
          fragments: ['frag-004', 'frag-015', 'frag-029', 'frag-031', 'frag-032'],
          info: {
            summary: 'Образован в 1898 году из родов Сунтар-Абага, Сылай, Павлов и Айдага.',
          },
        },
        {
          id: 'ново-александровка',
          name: 'Ново-Александровка',
          color: '#6B9194',
          fragments: ['frag-013'],
        },
        {
          id: 'хаданский',
          name: 'Хаданский',
          color: '#9F9190',
          fragments: ['frag-012'],
          info: {
            summary: 'Образован в 1898 году из родов Хадан, Карамда и Бордон.',
          },
        },
        {
          id: 'бакамдинский',
          name: 'Бакамдинский',
          color: '#ABBEC1',
          fragments: ['frag-034'],
          info: {
            summary:
              'Образован в 1898 году из родов Бакамда, Дунай и Молджой. 14 октября 1934 года был разделён между Куокунинским, Тойбохойским и Нахаринским наслегами.',
          },
        },
        {
          id: 'ii-бордонский',
          name: 'II Бордонский',
          color: '#956192',
          fragments: ['frag-006', 'frag-014'],
        },
        {
          id: 'арылахский',
          name: 'Арылахский',
          color: '#D4A5A5',
          fragments: ['frag-007'],
        },
        {
          id: 'ii-жарханский',
          name: 'II Жарханский',
          color: '#8FBC8F',
          fragments: ['frag-001', 'frag-024'],
        },
        {
          id: 'меитский',
          name: 'Меитский',
          color: '#DAA520',
          fragments: ['frag-008', 'frag-010'],
        },
        {
          id: 'нахарский',
          name: 'Нахарский',
          color: '#5F9EA0',
          fragments: ['frag-005'],
        },
        {
          id: 'i-нерюктяйский',
          name: 'I Нерюктяйский',
          color: '#CD853F',
          fragments: ['frag-009'],
        },
        {
          id: 'торбоховский',
          name: 'Торбоховский',
          color: '#708090',
          fragments: ['frag-011'],
        },
      ],
    },
  },
  1910: {
    internal: {
      title: 'Хочинский и Сунтарский улус Вилюйского округа',
      period: '1910 гг.',
      svgUrl: '/maps/main/main3.svg',
      territories: [
        {
          id: 'бутукайский',
          name: 'Бутукайский',
          color: '#7696FF',
          fragments: ['frag-021'],
        },
        {
          id: 'тюбяй-жарханский',
          name: 'Тюбяй-Жарханский',
          color: '#FF9776',
          fragments: ['frag-003'],
          info: {
            summary:
              'Образован из Оюнского рода, части Батурского рода I Жарханского наслега и части Жуккоянского рода Тюбяйского наслега.',
          },
        },
        {
          id: 'тюбяйский',
          name: 'Тюбяйский',
          color: '#78C643',
          fragments: ['frag-002', 'frag-026'],
        },
        {
          id: 'ii-нерюктяйский',
          name: 'II Нерюктяйский',
          color: '#B597BD',
          fragments: ['frag-025'],
        },
        {
          id: 'i-бордонский',
          name: 'I Бордонский',
          color: '#FFDD75',
          fragments: ['frag-027', 'frag-028', 'frag-030'],
        },
        {
          id: 'iii-бордонский',
          name: 'III Бордонский',
          color: '#99FFB8',
          fragments: ['frag-020', 'frag-033'],
          info: {
            summary:
              'Выделился в отдельный наслег в 1893 году из Тюбя-Ороховского, Чукарского и Тойбохойского родов I Бордонского наслега.',
          },
        },
        {
          id: 'хоринский',
          name: 'Хоринский',
          color: '#E79FA0',
          fragments: ['frag-017'],
        },
        {
          id: 'кокоринский',
          name: 'Кокоринский',
          color: '#B1A43F',
          fragments: ['frag-016'],
        },
        {
          id: 'омотский',
          name: 'Омотский',
          color: '#CCEBFF',
          fragments: ['frag-019'],
        },
        {
          id: 'кангаласский',
          name: 'Кангаласский',
          color: '#DDCCFF',
          fragments: ['frag-018', 'frag-022'],
        },
        {
          id: 'кюкяйский',
          name: 'Кюкяйский',
          color: '#97AEBC',
          fragments: ['frag-023'],
        },
        {
          id: 'сунтарское-сельское-сообщество',
          name: 'Сунтарское Сельское Сообщество',
          color: '#C68958',
          fragments: ['frag-004', 'frag-013', 'frag-015', 'frag-029', 'frag-031', 'frag-032'],
        },
        {
          id: 'хаданский',
          name: 'Хаданский',
          color: '#6B9194',
          fragments: ['frag-012'],
          info: {
            summary: 'Образован в 1898 году из родов Хадан, Карамда и Бордон.',
          },
        },
        {
          id: 'бакамдинский',
          name: 'Бакамдинский',
          color: '#9F9190',
          fragments: ['frag-034'],
          info: {
            summary:
              'Образован в 1898 году из родов Бакамда, Дунай и Молджой. 14 октября 1934 года был разделён между Куокунинским, Тойбохойским и Нахаринским наслегами.',
          },
        },
        {
          id: 'ii-бордонский',
          name: 'II Бордонский',
          color: '#ABBEC1',
          fragments: ['frag-006', 'frag-014'],
        },
        {
          id: 'арылахский',
          name: 'Арылахский',
          color: '#956192',
          fragments: ['frag-007'],
        },
        {
          id: 'ii-жарханский',
          name: 'II Жарханский',
          color: '#D4A5A5',
          fragments: ['frag-001', 'frag-024'],
        },
        {
          id: 'меитский',
          name: 'Меитский',
          color: '#8FBC8F',
          fragments: ['frag-008', 'frag-010'],
        },
        {
          id: 'нахарский',
          name: 'Нахарский',
          color: '#DAA520',
          fragments: ['frag-005'],
        },
        {
          id: 'i-нерюктяйский',
          name: 'I Нерюктяйский',
          color: '#5F9EA0',
          fragments: ['frag-009'],
        },
        {
          id: 'торбоховский',
          name: 'Торбоховский',
          color: '#CD853F',
          fragments: ['frag-011'],
        },
      ],
    },
  },
  1913: {
    internal: {
      title: 'Хочинский и Сунтарский улус Вилюйского округа',
      period: '1913 гг.',
      svgUrl: '/maps/main/main3.svg',
      territories: [
        {
          id: 'бутукайский',
          name: 'Бутукайский',
          color: '#7696FF',
          fragments: ['frag-021'],
        },
        {
          id: 'тюбяй-жарханский',
          name: 'Тюбяй-Жарханский',
          color: '#FF9776',
          fragments: ['frag-003'],
          info: {
            summary:
              'Образован из Оюнского рода, части Батурского рода I Жарханского наслега и части Жуккоянского рода Тюбяйского наслега.',
          },
        },
        {
          id: 'тюбяйский',
          name: 'Тюбяйский',
          color: '#78C643',
          fragments: ['frag-002', 'frag-026'],
        },
        {
          id: 'ii-нерюктяйский',
          name: 'II Нерюктяйский',
          color: '#B597BD',
          fragments: ['frag-025'],
        },
        {
          id: 'i-бордонский',
          name: 'I Бордонский',
          color: '#FFDD75',
          fragments: ['frag-027', 'frag-028', 'frag-030'],
        },
        {
          id: 'iii-бордонский',
          name: 'III Бордонский',
          color: '#99FFB8',
          fragments: ['frag-020', 'frag-033'],
          info: {
            summary:
              'Выделился в отдельный наслег в 1893 году из Тюбя-Ороховского, Чукарского и Тойбохойского родов I Бордонского наслега.',
          },
        },
        {
          id: 'хоринский',
          name: 'Хоринский',
          color: '#E79FA0',
          fragments: ['frag-017'],
        },
        {
          id: 'кокоринский',
          name: 'Кокоринский',
          color: '#B1A43F',
          fragments: ['frag-016'],
        },
        {
          id: 'омотский',
          name: 'Омотский',
          color: '#CCEBFF',
          fragments: ['frag-019'],
        },
        {
          id: 'кангаласский',
          name: 'Кангаласский',
          color: '#DDCCFF',
          fragments: ['frag-018'],
        },
        {
          id: 'мочусинский',
          name: 'Мочусинский',
          color: '#97AEBC',
          fragments: ['frag-022'],
        },
        {
          id: 'кюкяйский',
          name: 'Кюкяйский',
          color: '#C68958',
          fragments: ['frag-023'],
        },
        {
          id: 'сунтарское-сельское-сообщество',
          name: 'Сунтарское Сельское Сообщество',
          color: '#6B9194',
          fragments: ['frag-004', 'frag-013', 'frag-015', 'frag-029', 'frag-031', 'frag-032'],
        },
        {
          id: 'хаданский',
          name: 'Хаданский',
          color: '#9F9190',
          fragments: ['frag-012'],
          info: {
            summary: 'Образован в 1898 году из родов Хадан, Карамда и Бордон.',
          },
        },
        {
          id: 'бакамдинский',
          name: 'Бакамдинский',
          color: '#ABBEC1',
          fragments: ['frag-034'],
          info: {
            summary:
              'Образован в 1898 году из родов Бакамда, Дунай и Молджой. 14 октября 1934 года был разделён между Куокунинским, Тойбохойским и Нахаринским наслегами.',
          },
        },
        {
          id: 'ii-бордонский',
          name: 'II Бордонский',
          color: '#956192',
          fragments: ['frag-006', 'frag-014'],
        },
        {
          id: 'арылахский',
          name: 'Арылахский',
          color: '#D4A5A5',
          fragments: ['frag-007'],
        },
        {
          id: 'ii-жарханский',
          name: 'II Жарханский',
          color: '#8FBC8F',
          fragments: ['frag-001', 'frag-024'],
        },
        {
          id: 'меитский',
          name: 'Меитский',
          color: '#DAA520',
          fragments: ['frag-008', 'frag-010'],
        },
        {
          id: 'нахарский',
          name: 'Нахарский',
          color: '#5F9EA0',
          fragments: ['frag-005'],
        },
        {
          id: 'i-нерюктяйский',
          name: 'I Нерюктяйский',
          color: '#CD853F',
          fragments: ['frag-009'],
        },
        {
          id: 'торбоховский',
          name: 'Торбоховский',
          color: '#708090',
          fragments: ['frag-011'],
        },
      ],
    },
  },
  1914: {
    internal: {
      title: 'Хочинский и Сунтарский улус Вилюйского округа',
      period: '1914 гг.',
      svgUrl: '/maps/main/main3.svg',
      territories: [
        {
          id: 'бутукайский',
          name: 'Бутукайский',
          color: '#7696FF',
          fragments: ['frag-021'],
        },
        {
          id: 'тюбяй-жарханский',
          name: 'Тюбяй-Жарханский',
          color: '#FF9776',
          fragments: ['frag-003'],
          info: {
            summary:
              'Образован из Оюнского рода, части Батурского рода I Жарханского наслега и части Жуккоянского рода Тюбяйского наслега.',
          },
        },
        {
          id: 'тюбяйский',
          name: 'Тюбяйский',
          color: '#78C643',
          fragments: ['frag-002', 'frag-026'],
        },
        {
          id: 'ii-нерюктяйский',
          name: 'II Нерюктяйский',
          color: '#B597BD',
          fragments: ['frag-025'],
        },
        {
          id: 'i-бордонский',
          name: 'I Бордонский',
          color: '#FFDD75',
          fragments: ['frag-027', 'frag-028', 'frag-030'],
        },
        {
          id: 'iii-бордонский',
          name: 'III Бордонский',
          color: '#99FFB8',
          fragments: ['frag-020', 'frag-033'],
          info: {
            summary:
              'Выделился в отдельный наслег в 1893 году из Тюбя-Ороховского, Чукарского и Тойбохойского родов I Бордонского наслега.',
          },
        },
        {
          id: 'хоринский',
          name: 'Хоринский',
          color: '#E79FA0',
          fragments: ['frag-017'],
        },
        {
          id: 'кокоринский',
          name: 'Кокоринский',
          color: '#B1A43F',
          fragments: ['frag-016'],
        },
        {
          id: 'омотский',
          name: 'Омотский',
          color: '#CCEBFF',
          fragments: ['frag-019'],
        },
        {
          id: 'кангаласский',
          name: 'Кангаласский',
          color: '#DDCCFF',
          fragments: ['frag-018'],
        },
        {
          id: 'мочусинский',
          name: 'Мочусинский',
          color: '#97AEBC',
          fragments: ['frag-022'],
        },
        {
          id: 'кюкяйский',
          name: 'Кюкяйский',
          color: '#C68958',
          fragments: ['frag-023'],
        },
        {
          id: 'сунтарское-сельское-сообщество',
          name: 'Сунтарское Сельское Сообщество',
          color: '#6B9194',
          fragments: ['frag-004', 'frag-013', 'frag-015', 'frag-029', 'frag-031', 'frag-032'],
        },
        {
          id: 'хаданский',
          name: 'Хаданский',
          color: '#9F9190',
          fragments: ['frag-012'],
          info: {
            summary: 'Образован в 1898 году из родов Хадан, Карамда и Бордон.',
          },
        },
        {
          id: 'бакамдинский',
          name: 'Бакамдинский',
          color: '#ABBEC1',
          fragments: ['frag-034'],
          info: {
            summary:
              'Образован в 1898 году из родов Бакамда, Дунай и Молджой. 14 октября 1934 года был разделён между Куокунинским, Тойбохойским и Нахаринским наслегами.',
          },
        },
        {
          id: 'ii-бордонский',
          name: 'II Бордонский',
          color: '#956192',
          fragments: ['frag-006', 'frag-014'],
        },
        {
          id: 'арылахский',
          name: 'Арылахский',
          color: '#D4A5A5',
          fragments: ['frag-007'],
        },
        {
          id: 'ii-жарханский',
          name: 'II Жарханский',
          color: '#8FBC8F',
          fragments: ['frag-001', 'frag-024'],
        },
        {
          id: 'верхне-меитский',
          name: 'Верхне-Меитский',
          color: '#DAA520',
          fragments: ['frag-010'],
        },
        {
          id: 'меитский',
          name: 'Меитский',
          color: '#5F9EA0',
          fragments: ['frag-008'],
        },
        {
          id: 'нахарский',
          name: 'Нахарский',
          color: '#CD853F',
          fragments: ['frag-005'],
        },
        {
          id: 'i-нерюктяйский',
          name: 'I Нерюктяйский',
          color: '#708090',
          fragments: ['frag-009'],
        },
        {
          id: 'торбоховский',
          name: 'Торбоховский',
          color: '#BC8F8F',
          fragments: ['frag-011'],
        },
      ],
    },
  },
  1915: {
    internal: {
      title: 'Хочинский и Сунтарский улус Вилюйского округа',
      period: '1915 гг.',
      svgUrl: '/maps/main/main3.svg',
      territories: [
        {
          id: 'бутукайский',
          name: 'Бутукайский',
          color: '#7696FF',
          fragments: ['frag-021'],
        },
        {
          id: 'тюбяй-жарханский',
          name: 'Тюбяй-Жарханский',
          color: '#FF9776',
          fragments: ['frag-003'],
          info: {
            summary:
              'Образован из Оюнского рода, части Батурского рода I Жарханского наслега и части Жуккоянского рода Тюбяйского наслега.',
          },
        },
        {
          id: 'тюбяйский',
          name: 'Тюбяйский',
          color: '#78C643',
          fragments: ['frag-002', 'frag-026'],
        },
        {
          id: 'ii-нерюктяйский',
          name: 'II Нерюктяйский',
          color: '#B597BD',
          fragments: ['frag-025'],
        },
        {
          id: 'i-бордонский',
          name: 'I Бордонский',
          color: '#FFDD75',
          fragments: ['frag-027', 'frag-028', 'frag-030'],
        },
        {
          id: 'iii-бордонский',
          name: 'III Бордонский',
          color: '#99FFB8',
          fragments: ['frag-020'],
          info: {
            summary:
              'Выделился в отдельный наслег в 1893 году из Тюбя-Ороховского, Чукарского и Тойбохойского родов I Бордонского наслега.',
          },
        },
        {
          id: 'чуукаар',
          name: 'Чуукаар',
          color: '#E79FA0',
          fragments: ['frag-033'],
          info: {
            summary:
              'Образован 28 ноября 1915 года из Чукарского и Чубулукского родов III Бордонского наслега.',
          },
        },
        {
          id: 'хоринский',
          name: 'Хоринский',
          color: '#B1A43F',
          fragments: ['frag-017'],
        },
        {
          id: 'кокоринский',
          name: 'Кокоринский',
          color: '#CCEBFF',
          fragments: ['frag-016'],
        },
        {
          id: 'омотский',
          name: 'Омотский',
          color: '#DDCCFF',
          fragments: ['frag-019'],
        },
        {
          id: 'кангаласский',
          name: 'Кангаласский',
          color: '#97AEBC',
          fragments: ['frag-018'],
        },
        {
          id: 'мочусинский',
          name: 'Мочусинский',
          color: '#C68958',
          fragments: ['frag-022'],
        },
        {
          id: 'кюкяйский',
          name: 'Кюкяйский',
          color: '#6B9194',
          fragments: ['frag-023'],
        },
        {
          id: 'сунтарское-сельское-сообщество',
          name: 'Сунтарское Сельское Сообщество',
          color: '#9F9190',
          fragments: ['frag-004', 'frag-013', 'frag-015', 'frag-029', 'frag-031', 'frag-032'],
        },
        {
          id: 'хаданский',
          name: 'Хаданский',
          color: '#ABBEC1',
          fragments: ['frag-012'],
          info: {
            summary: 'Образован в 1898 году из родов Хадан, Карамда и Бордон.',
          },
        },
        {
          id: 'бакамдинский',
          name: 'Бакамдинский',
          color: '#956192',
          fragments: ['frag-034'],
          info: {
            summary:
              'Образован в 1898 году из родов Бакамда, Дунай и Молджой. 14 октября 1934 года был разделён между Куокунинским, Тойбохойским и Нахаринским наслегами.',
          },
        },
        {
          id: 'ii-бордонский',
          name: 'II Бордонский',
          color: '#D4A5A5',
          fragments: ['frag-006', 'frag-014'],
        },
        {
          id: 'арылахский',
          name: 'Арылахский',
          color: '#8FBC8F',
          fragments: ['frag-007'],
        },
        {
          id: 'ii-жарханский',
          name: 'II Жарханский',
          color: '#DAA520',
          fragments: ['frag-001', 'frag-024'],
        },
        {
          id: 'верхне-меитский',
          name: 'Верхне-Меитский',
          color: '#5F9EA0',
          fragments: ['frag-010'],
        },
        {
          id: 'меитский',
          name: 'Меитский',
          color: '#CD853F',
          fragments: ['frag-008'],
        },
        {
          id: 'нахарский',
          name: 'Нахарский',
          color: '#708090',
          fragments: ['frag-005'],
        },
        {
          id: 'i-нерюктяйский',
          name: 'I Нерюктяйский',
          color: '#BC8F8F',
          fragments: ['frag-009'],
        },
        {
          id: 'торбоховский',
          name: 'Торбоховский',
          color: '#4682B4',
          fragments: ['frag-011'],
        },
      ],
    },
  },
  1917: {
    internal: {
      title: 'Хочинский и Сунтарский улус Вилюйского округа',
      period: '1917 гг.',
      svgUrl: '/maps/main/main3.svg',
      territories: [
        {
          id: 'бутукайский',
          name: 'Бутукайский',
          color: '#7696FF',
          fragments: ['frag-021'],
        },
        {
          id: 'тюбяй-жарханский',
          name: 'Тюбяй-Жарханский',
          color: '#FF9776',
          fragments: ['frag-003'],
          info: {
            summary:
              'Образован из Оюнского рода, части Батурского рода I Жарханского наслега и части Жуккоянского рода Тюбяйского наслега.',
          },
        },
        {
          id: 'тюбяйский',
          name: 'Тюбяйский',
          color: '#78C643',
          fragments: ['frag-002', 'frag-026'],
        },
        {
          id: 'ii-нерюктяйский',
          name: 'II Нерюктяйский',
          color: '#B597BD',
          fragments: ['frag-025'],
        },
        {
          id: 'чакырский',
          name: 'Чакырский',
          color: '#FFDD75',
          fragments: ['frag-030'],
        },
        {
          id: 'i-бордонский',
          name: 'I Бордонский',
          color: '#99FFB8',
          fragments: ['frag-028'],
        },
        {
          id: 'эльгяйский',
          name: 'Эльгяйский',
          color: '#E79FA0',
          fragments: ['frag-027'],
        },
        {
          id: 'iii-бордонский',
          name: 'III Бордонский',
          color: '#B1A43F',
          fragments: ['frag-020'],
          info: {
            summary:
              'Выделился в отдельный наслег в 1893 году из Тюбя-Ороховского, Чукарского и Тойбохойского родов I Бордонского наслега.',
          },
        },
        {
          id: 'чуукаар',
          name: 'Чуукаар',
          color: '#CCEBFF',
          fragments: ['frag-033'],
          info: {
            summary:
              'Образован 28 ноября 1915 года из Чукарского и Чубулукского родов III Бордонского наслега.',
          },
        },
        {
          id: 'хоринский',
          name: 'Хоринский',
          color: '#DDCCFF',
          fragments: ['frag-017'],
        },
        {
          id: 'кокоринский',
          name: 'Кокоринский',
          color: '#97AEBC',
          fragments: ['frag-016'],
        },
        {
          id: 'омот-омотский',
          name: 'Омот-Омотский',
          color: '#C68958',
          fragments: ['frag-019'],
        },
        {
          id: 'кангаласский',
          name: 'Кангаласский',
          color: '#6B9194',
          fragments: ['frag-018'],
        },
        {
          id: 'мочусинский',
          name: 'Мочусинский',
          color: '#9F9190',
          fragments: ['frag-022'],
        },
        {
          id: 'кюкяйский',
          name: 'Кюкяйский',
          color: '#ABBEC1',
          fragments: ['frag-023'],
        },
        {
          id: 'сунтарское-сельское-сообщество',
          name: 'Сунтарское Сельское Сообщество',
          color: '#956192',
          fragments: ['frag-004', 'frag-013', 'frag-015', 'frag-029', 'frag-031', 'frag-032'],
        },
        {
          id: 'хаданский',
          name: 'Хаданский',
          color: '#D4A5A5',
          fragments: ['frag-012'],
          info: {
            summary: 'Образован в 1898 году из родов Хадан, Карамда и Бордон.',
          },
        },
        {
          id: 'бакамдинский',
          name: 'Бакамдинский',
          color: '#8FBC8F',
          fragments: ['frag-034'],
          info: {
            summary:
              'Образован в 1898 году из родов Бакамда, Дунай и Молджой. 14 октября 1934 года был разделён между Куокунинским, Тойбохойским и Нахаринским наслегами.',
          },
        },
        {
          id: 'ii-бордонский',
          name: 'II Бордонский',
          color: '#DAA520',
          fragments: ['frag-006', 'frag-014'],
        },
        {
          id: 'арылахский',
          name: 'Арылахский',
          color: '#5F9EA0',
          fragments: ['frag-007'],
        },
        {
          id: 'ii-жарханский',
          name: 'II Жарханский',
          color: '#CD853F',
          fragments: ['frag-001', 'frag-024'],
        },
        {
          id: 'верхне-меитский',
          name: 'Верхне-Меитский',
          color: '#708090',
          fragments: ['frag-010'],
        },
        {
          id: 'нижне-меитский',
          name: 'Нижне-Меитский',
          color: '#BC8F8F',
          fragments: ['frag-008'],
        },
        {
          id: 'нахарский',
          name: 'Нахарский',
          color: '#4682B4',
          fragments: ['frag-005'],
        },
        {
          id: 'i-нерюктяйский',
          name: 'I Нерюктяйский',
          color: '#DDA0DD',
          fragments: ['frag-009'],
        },
        {
          id: 'торбоховский',
          name: 'Торбоховский',
          color: '#F5F09A',
          fragments: ['frag-011'],
        },
      ],
    },
  },
  1920: {
    internal: {
      title: 'Хочинский и Сунтарский улус Вилюйского округа',
      period: '1919-1921 гг.',
      svgUrl: '/maps/main/main3.svg',
      territories: [
        {
          id: 'бутукайский',
          name: 'Бутукайский',
          color: '#7696FF',
          fragments: ['frag-021'],
        },
        {
          id: 'тюбяй-жарханский',
          name: 'Тюбяй-Жарханский',
          color: '#FF9776',
          fragments: ['frag-003'],
          info: {
            summary:
              'Образован из Оюнского рода, части Батурского рода I Жарханского наслега и части Жуккоянского рода Тюбяйского наслега.',
          },
        },
        {
          id: 'тюбяйский',
          name: 'Тюбяйский',
          color: '#78C643',
          fragments: ['frag-002', 'frag-026'],
        },
        {
          id: 'ii-нерюктяйский',
          name: 'II Нерюктяйский',
          color: '#B597BD',
          fragments: ['frag-025'],
        },
        {
          id: 'чакырский',
          name: 'Чакырский',
          color: '#FFDD75',
          fragments: ['frag-030'],
        },
        {
          id: 'i-бордонский',
          name: 'I Бордонский',
          color: '#99FFB8',
          fragments: ['frag-028'],
        },
        {
          id: 'эльгяйский',
          name: 'Эльгяйский',
          color: '#E79FA0',
          fragments: ['frag-027'],
        },
        {
          id: 'iii-бордонский',
          name: 'III Бордонский',
          color: '#B1A43F',
          fragments: ['frag-020'],
          info: {
            summary:
              'Выделился в отдельный наслег в 1893 году из Тюбя-Ороховского, Чукарского и Тойбохойского родов I Бордонского наслега.',
          },
        },
        {
          id: 'чуукаар',
          name: 'Чуукаар',
          color: '#CCEBFF',
          fragments: ['frag-033'],
          info: {
            summary:
              'Образован 28 ноября 1915 года из Чукарского и Чубулукского родов III Бордонского наслега.',
          },
        },
        {
          id: 'хоринский',
          name: 'Хоринский',
          color: '#DDCCFF',
          fragments: ['frag-016', 'frag-017'],
        },
        {
          id: 'омотский',
          name: 'Омотский',
          color: '#97AEBC',
          fragments: ['frag-019'],
        },
        {
          id: 'кангаласский',
          name: 'Кангаласский',
          color: '#C68958',
          fragments: ['frag-018'],
        },
        {
          id: 'мочусинский',
          name: 'Мочусинский',
          color: '#6B9194',
          fragments: ['frag-022'],
        },
        {
          id: 'кюкяйский',
          name: 'Кюкяйский',
          color: '#9F9190',
          fragments: ['frag-023'],
        },
        {
          id: 'сунтарский',
          name: 'Сунтарский',
          color: '#ABBEC1',
          fragments: ['frag-004', 'frag-015', 'frag-029', 'frag-031', 'frag-032'],
          info: {
            summary: 'Образован в 1898 году из родов Сунтар-Абага, Сылай, Павлов и Айдага.',
          },
        },
        {
          id: 'хаданский',
          name: 'Хаданский',
          color: '#956192',
          fragments: ['frag-012', 'frag-013'],
          info: {
            summary: 'Образован в 1898 году из родов Хадан, Карамда и Бордон.',
          },
        },
        {
          id: 'бакамдинский',
          name: 'Бакамдинский',
          color: '#D4A5A5',
          fragments: ['frag-034'],
          info: {
            summary:
              'Образован в 1898 году из родов Бакамда, Дунай и Молджой. 14 октября 1934 года был разделён между Куокунинским, Тойбохойским и Нахаринским наслегами.',
          },
        },
        {
          id: 'ii-бордонский',
          name: 'II Бордонский',
          color: '#8FBC8F',
          fragments: ['frag-006', 'frag-014'],
        },
        {
          id: 'арылахский',
          name: 'Арылахский',
          color: '#DAA520',
          fragments: ['frag-007'],
        },
        {
          id: 'ii-жарханский',
          name: 'II Жарханский',
          color: '#5F9EA0',
          fragments: ['frag-001', 'frag-024'],
        },
        {
          id: 'верхне-меитский',
          name: 'Верхне-Меитский',
          color: '#CD853F',
          fragments: ['frag-010'],
        },
        {
          id: 'нижне-меитский',
          name: 'Нижне-Меитский',
          color: '#708090',
          fragments: ['frag-008'],
        },
        {
          id: 'нахарский',
          name: 'Нахарский',
          color: '#BC8F8F',
          fragments: ['frag-005'],
        },
        {
          id: 'i-нерюктяйский',
          name: 'I Нерюктяйский',
          color: '#4682B4',
          fragments: ['frag-009'],
        },
        {
          id: 'торбоховский',
          name: 'Торбоховский',
          color: '#DDA0DD',
          fragments: ['frag-011'],
        },
      ],
    },
  },
  1923: {
    internal: {
      title: 'Хочинский и Сунтарский улус Вилюйского округа',
      period: '1922-1925 гг.',
      svgUrl: '/maps/main/main3.svg',
      territories: [
        {
          id: 'бутукайский',
          name: 'Бутукайский',
          color: '#7696FF',
          fragments: ['frag-021'],
        },
        {
          id: 'тюбяй-жарханский',
          name: 'Тюбяй-Жарханский',
          color: '#FF9776',
          fragments: ['frag-003'],
          info: {
            summary:
              'Образован из Оюнского рода, части Батурского рода I Жарханского наслега и части Жуккоянского рода Тюбяйского наслега.',
          },
        },
        {
          id: 'тюбяйский',
          name: 'Тюбяйский',
          color: '#78C643',
          fragments: ['frag-002', 'frag-026'],
        },
        {
          id: 'ii-нерюктяйский',
          name: 'II Нерюктяйский',
          color: '#B597BD',
          fragments: ['frag-025'],
        },
        {
          id: 'чакырский',
          name: 'Чакырский',
          color: '#FFDD75',
          fragments: ['frag-030'],
        },
        {
          id: 'i-бордонский',
          name: 'I Бордонский',
          color: '#99FFB8',
          fragments: ['frag-028'],
        },
        {
          id: 'эльгяйский',
          name: 'Эльгяйский',
          color: '#E79FA0',
          fragments: ['frag-027'],
        },
        {
          id: 'iii-бордонский',
          name: 'III Бордонский',
          color: '#B1A43F',
          fragments: ['frag-020'],
          info: {
            summary:
              'Выделился в отдельный наслег в 1893 году из Тюбя-Ороховского, Чукарского и Тойбохойского родов I Бордонского наслега.',
          },
        },
        {
          id: 'чуукаар',
          name: 'Чуукаар',
          color: '#CCEBFF',
          fragments: ['frag-033'],
          info: {
            summary:
              'Образован 28 ноября 1915 года из Чукарского и Чубулукского родов III Бордонского наслега.',
          },
        },
        {
          id: 'хоринский',
          name: 'Хоринский',
          color: '#DDCCFF',
          fragments: ['frag-016', 'frag-017'],
        },
        {
          id: 'омотский',
          name: 'Омотский',
          color: '#97AEBC',
          fragments: ['frag-019'],
        },
        {
          id: 'кангаласский',
          name: 'Кангаласский',
          color: '#C68958',
          fragments: ['frag-018'],
        },
        {
          id: 'мочусинский',
          name: 'Мочусинский',
          color: '#6B9194',
          fragments: ['frag-022'],
        },
        {
          id: 'кюкяйский',
          name: 'Кюкяйский',
          color: '#9F9190',
          fragments: ['frag-023'],
        },
        {
          id: 'сунтарский',
          name: 'Сунтарский',
          color: '#ABBEC1',
          fragments: ['frag-004', 'frag-015', 'frag-029', 'frag-031', 'frag-032'],
          info: {
            summary: 'Образован в 1898 году из родов Сунтар-Абага, Сылай, Павлов и Айдага.',
          },
        },
        {
          id: 'хаданский',
          name: 'Хаданский',
          color: '#956192',
          fragments: ['frag-012', 'frag-013'],
          info: {
            summary: 'Образован в 1898 году из родов Хадан, Карамда и Бордон.',
          },
        },
        {
          id: 'бакамдинский',
          name: 'Бакамдинский',
          color: '#D4A5A5',
          fragments: ['frag-034'],
          info: {
            summary:
              'Образован в 1898 году из родов Бакамда, Дунай и Молджой. 14 октября 1934 года был разделён между Куокунинским, Тойбохойским и Нахаринским наслегами.',
          },
        },
        {
          id: 'ii-бордонский',
          name: 'II Бордонский',
          color: '#8FBC8F',
          fragments: ['frag-006', 'frag-014'],
        },
        {
          id: 'арылахский',
          name: 'Арылахский',
          color: '#DAA520',
          fragments: ['frag-007'],
        },
        {
          id: 'ii-жарханский',
          name: 'II Жарханский',
          color: '#5F9EA0',
          fragments: ['frag-001', 'frag-024'],
        },
        {
          id: 'верхне-меитский',
          name: 'Верхне-Меитский',
          color: '#CD853F',
          fragments: ['frag-010'],
        },
        {
          id: 'матчагинский',
          name: 'Матчагинский',
          color: '#708090',
          fragments: ['frag-008'],
          info: {
            summary: 'часть терр.Нахарского и 1 Нерюктяй',
          },
        },
        {
          id: 'нахарский',
          name: 'Нахарский',
          color: '#BC8F8F',
          fragments: ['frag-005'],
        },
        {
          id: 'i-нерюктяйский',
          name: 'I Нерюктяйский',
          color: '#4682B4',
          fragments: ['frag-009'],
        },
        {
          id: 'торбоховский',
          name: 'Торбоховский',
          color: '#DDA0DD',
          fragments: ['frag-011'],
        },
      ],
    },
  },
  1930: {
    external: {
      title: 'Сунтарский район Якутской АССР',
      period: '1930 гг.',
      svgUrl: '/maps/external/1930.svg',
      territories: [
        {
          id: '1930-external',
          name: 'Сунтарский район Якутской АССР',
          info: {
            summary:
              'Улус Вилюйского округа, выделившийся из более крупного административного деления к концу XIX века. Занимал восточную часть современного Сунтарского района.',
            facts: [
              { label: 'Округ', value: 'Вилюйский округ' },
              { label: 'Статус в 1930 г.', value: 'Улус' },
            ],
          },
        },
      ],
    },
    internal: {
      title: 'Сунтарский район Якутской АССР',
      period: '1930 гг.',
      svgUrl: '/maps/main/main3.svg',
      territories: [
        {
          id: 'бутукайский',
          name: 'Бутукайский',
          color: '#7696FF',
          fragments: FRAGMENTS_1930['бутукайский'],
        },
        {
          id: 'тюбяй-жарханский',
          name: 'Тюбяй-Жарханский',
          color: '#FF9776',
          fragments: FRAGMENTS_1930['тюбяй-жарханский'],
          info: {
            summary:
              'Образован из Оюнского рода, части Батурского рода I Жарханского наслега и части Жуккоянского рода Тюбяйского наслега.',
          },
        },
        {
          id: 'тюбяйский',
          name: 'Тюбяйский',
          color: '#78C643',
          fragments: FRAGMENTS_1930['тюбяйский'],
        },
        {
          id: 'ii-нерюктяйский',
          name: 'II Нерюктяйский',
          color: '#B597BD',
          fragments: FRAGMENTS_1930['ii-нерюктяйский'],
        },
        {
          id: 'чакырский',
          name: 'Чакырский',
          color: '#FFDD75',
          fragments: FRAGMENTS_1930['чакырский'],
        },
        {
          id: 'i-бордонский',
          name: 'I Бордонский',
          color: '#99FFB8',
          fragments: FRAGMENTS_1930['i-бордонский'],
        },
        {
          id: 'эльгяйский',
          name: 'Эльгяйский',
          color: '#E79FA0',
          fragments: FRAGMENTS_1930['эльгяйский'],
        },
        {
          id: 'iii-бордонский',
          name: 'III Бордонский',
          color: '#B1A43F',
          fragments: FRAGMENTS_1930['iii-бордонский'],
          info: {
            summary:
              'Выделился в отдельный наслег в 1893 году из Тюбя-Ороховского, Чукарского и Тойбохойского родов I Бордонского наслега.',
          },
        },
        {
          id: 'чуукаар',
          name: 'Чуукаар',
          color: '#CCEBFF',
          fragments: FRAGMENTS_1930['чуукаар'],
          info: {
            summary:
              'Образован 28 ноября 1915 года из Чукарского и Чубулукского родов III Бордонского наслега.',
          },
        },
        {
          id: 'хоринский',
          name: 'Хоринский',
          color: '#DDCCFF',
          fragments: FRAGMENTS_1930['хоринский'],
        },
        {
          id: 'омотский',
          name: 'Омотский',
          color: '#97AEBC',
          fragments: FRAGMENTS_1930['омотский'],
          info: {
            summary:
              '14 октября 1934 года наслег был упразднён: большая часть территории вошла в состав Хоринского, меньшая часть — в состав Кангаласского наслега.',
          },
        },
        {
          id: 'кангаласский',
          name: 'Кангаласский',
          color: '#C68958',
          fragments: FRAGMENTS_1930['кангаласский'],
        },
        {
          id: 'мочусинский',
          name: 'Мочусинский',
          color: '#6B9194',
          fragments: FRAGMENTS_1930['мочусинский'],
        },
        {
          id: 'кюкяйский',
          name: 'Кюкяйский',
          color: '#9F9190',
          fragments: FRAGMENTS_1930['кюкяйский'],
        },
        {
          id: 'сунтарский',
          name: 'Сунтарский',
          color: '#ABBEC1',
          fragments: FRAGMENTS_1930['сунтарский'],
          info: {
            summary: 'Образован в 1898 году из родов Сунтар-Абага, Сылай, Павлов и Айдага.',
          },
        },
        {
          id: 'хаданский',
          name: 'Хаданский',
          color: '#956192',
          fragments: FRAGMENTS_1930['хаданский'],
          info: {
            summary: 'Образован в 1898 году из родов Хадан, Карамда и Бордон.',
          },
        },
        {
          id: 'бакамдинский',
          name: 'Бакамдинский',
          color: '#D4A5A5',
          fragments: FRAGMENTS_1930['бакамдинский'],
          info: {
            summary:
              'Образован в 1898 году из родов Бакамда, Дунай и Молджой. 14 октября 1934 года был разделён между Куокунинским, Тойбохойским и Нахаринским наслегами.',
          },
        },
        {
          id: 'ii-бордонский',
          name: 'II Бордонский',
          color: '#8FBC8F',
          fragments: FRAGMENTS_1930['ii-бордонский'],
        },
        {
          id: 'арылахский',
          name: 'Арылахский',
          color: '#DAA520',
          fragments: FRAGMENTS_1930['арылахский'],
        },
        {
          id: 'ii-жарханский',
          name: 'II Жарханский',
          color: '#5F9EA0',
          fragments: FRAGMENTS_1930['ii-жарханский'],
        },
        {
          id: 'верхне-меитский',
          name: 'Верхне-Меитский',
          color: '#CD853F',
          fragments: FRAGMENTS_1930['верхне-меитский'],
        },
        {
          id: 'вилючанский',
          name: 'Вилючанский',
          color: '#708090',
          fragments: FRAGMENTS_1930['вилючанский'],
        },
        {
          id: 'нахарский',
          name: 'Нахарский',
          color: '#BC8F8F',
          fragments: FRAGMENTS_1930['нахарский'],
        },
        {
          id: 'i-нерюктяйский',
          name: 'I Нерюктяйский',
          color: '#4682B4',
          fragments: FRAGMENTS_1930['i-нерюктяйский'],
        },
        {
          id: 'торбоховский',
          name: 'Торбоховский',
          color: '#DDA0DD',
          fragments: FRAGMENTS_1930['торбоховский'],
        },
      ],
    },
  },
  1932: {
    internal: {
      title: 'Сунтарский район Якутской АССР',
      period: '1932 гг.',
      svgUrl: '/maps/main/main3.svg',
      territories: [
        {
          id: 'бутукайский',
          name: 'Бутукайский',
          color: '#7696FF',
          fragments: FRAGMENTS_1930['бутукайский'],
        },
        {
          id: 'тюбяй-жарханский',
          name: 'Тюбяй-Жарханский',
          color: '#FF9776',
          fragments: FRAGMENTS_1930['тюбяй-жарханский'],
          info: {
            summary:
              'Образован из Оюнского рода, части Батурского рода I Жарханского наслега и части Жуккоянского рода Тюбяйского наслега.',
          },
        },
        {
          id: 'тюбяйский',
          name: 'Тюбяйский',
          color: '#78C643',
          fragments: FRAGMENTS_1930['тюбяйский'],
        },
        {
          id: 'ii-нерюктяйский',
          name: 'II Нерюктяйский',
          color: '#B597BD',
          fragments: FRAGMENTS_1930['ii-нерюктяйский'],
        },
        {
          id: 'чакырский',
          name: 'Чакырский',
          color: '#FFDD75',
          fragments: FRAGMENTS_1930['чакырский'],
        },
        {
          id: 'i-бордонский',
          name: 'I Бордонский',
          color: '#99FFB8',
          fragments: FRAGMENTS_1930['i-бордонский'],
        },
        {
          id: 'эльгяйский',
          name: 'Эльгяйский',
          color: '#E79FA0',
          fragments: FRAGMENTS_1930['эльгяйский'],
        },
        {
          id: 'iii-бордонский',
          name: 'III Бордонский',
          color: '#B1A43F',
          fragments: FRAGMENTS_1930['iii-бордонский'],
          info: {
            summary:
              'Выделился в отдельный наслег в 1893 году из Тюбя-Ороховского, Чукарского и Тойбохойского родов I Бордонского наслега.',
          },
        },
        {
          id: 'чуукаар',
          name: 'Чуукаар',
          color: '#CCEBFF',
          fragments: FRAGMENTS_1930['чуукаар'],
          info: {
            summary:
              'Образован 28 ноября 1915 года из Чукарского и Чубулукского родов III Бордонского наслега.',
          },
        },
        {
          id: 'хоринский',
          name: 'Хоринский',
          color: '#DDCCFF',
          fragments: FRAGMENTS_1930['хоринский'],
        },
        {
          id: 'омотский',
          name: 'Омотский',
          color: '#97AEBC',
          fragments: FRAGMENTS_1930['омотский'],
          info: {
            summary:
              '14 октября 1934 года наслег был упразднён: большая часть территории вошла в состав Хоринского, меньшая часть — в состав Кангаласского наслега.',
          },
        },
        {
          id: 'кангаласский',
          name: 'Кангаласский',
          color: '#C68958',
          fragments: FRAGMENTS_1930['кангаласский'],
        },
        {
          id: 'мочусинский',
          name: 'Мочусинский',
          color: '#6B9194',
          fragments: FRAGMENTS_1930['мочусинский'],
        },
        {
          id: 'кюкяйский',
          name: 'Кюкяйский',
          color: '#9F9190',
          fragments: FRAGMENTS_1930['кюкяйский'],
        },
        {
          id: 'сунтарский',
          name: 'Сунтарский',
          color: '#ABBEC1',
          fragments: FRAGMENTS_1930['сунтарский'],
          info: {
            summary: 'Образован в 1898 году из родов Сунтар-Абага, Сылай, Павлов и Айдага.',
          },
        },
        {
          id: 'хаданский',
          name: 'Хаданский',
          color: '#956192',
          fragments: FRAGMENTS_1930['хаданский'],
          info: {
            summary: 'Образован в 1898 году из родов Хадан, Карамда и Бордон.',
          },
        },
        {
          id: 'бакамдинский',
          name: 'Бакамдинский',
          color: '#D4A5A5',
          fragments: FRAGMENTS_1930['бакамдинский'],
          info: {
            summary:
              'Образован в 1898 году из родов Бакамда, Дунай и Молджой. 14 октября 1934 года был разделён между Куокунинским, Тойбохойским и Нахаринским наслегами.',
          },
        },
        {
          id: 'ii-бордонский',
          name: 'II Бордонский',
          color: '#8FBC8F',
          fragments: FRAGMENTS_1930['ii-бордонский'],
        },
        {
          id: 'арылахский',
          name: 'Арылахский',
          color: '#DAA520',
          fragments: FRAGMENTS_1930['арылахский'],
        },
        {
          id: 'ii-жарханский',
          name: 'II Жарханский',
          color: '#5F9EA0',
          fragments: FRAGMENTS_1930['ii-жарханский'],
        },
        {
          id: 'верхне-меитский',
          name: 'Верхне-Меитский',
          color: '#CD853F',
          fragments: FRAGMENTS_1930['верхне-меитский'],
        },
        {
          id: 'вилючанский',
          name: 'Вилючанский',
          color: '#708090',
          fragments: FRAGMENTS_1930['вилючанский'],
        },
        {
          id: 'нахарский',
          name: 'Нахарский',
          color: '#BC8F8F',
          fragments: FRAGMENTS_1930['нахарский'],
        },
        {
          id: 'i-нерюктяйский',
          name: 'I Нерюктяйский',
          color: '#4682B4',
          fragments: FRAGMENTS_1930['i-нерюктяйский'],
          info: {
            summary:
              '14 октября 1934 года наслег был упразднён, его территория разделена между Куокунинским, Тойбохойским и Нахаринским наслегами.',
          },
        },
        {
          id: 'торбоховский',
          name: 'Торбоховский',
          color: '#DDA0DD',
          fragments: FRAGMENTS_1930['торбоховский'],
        },
      ],
    },
  },
  1934: {
    internal: {
      title: 'Сунтарский район Якутской АССР',
      period: '1934 гг.',
      svgUrl: '/maps/main/main3.svg',
      territories: [
        {
          id: 'бутукайский',
          name: 'Бутукайский',
          color: '#7696FF',
          fragments: FRAGMENTS_1934['бутукайский'],
        },
        {
          id: 'тюбяй-жарханский',
          name: 'Тюбяй-Жарханский',
          color: '#FF9776',
          fragments: FRAGMENTS_1934['тюбяй-жарханский'],
          info: {
            summary:
              'Образован из Оюнского рода, части Батурского рода I Жарханского наслега и части Жуккоянского рода Тюбяйского наслега.',
          },
        },
        {
          id: 'милякинкий',
          name: 'Милякинкий',
          color: '#78C643',
          fragments: FRAGMENTS_1934['милякинкий'],
          info: {
            summary:
              'основная часть Тюбяйского наслега, “ Жарханского и ВерхнеМеитского наслегов на р.Ыгыатта',
          },
        },
        {
          id: 'тюбяйский',
          name: 'Тюбяйский',
          color: '#B597BD',
          fragments: FRAGMENTS_1934['тюбяйский'],
        },
        {
          id: 'ii-нерюктяйский',
          name: 'II Нерюктяйский',
          color: '#FFDD75',
          fragments: FRAGMENTS_1934['ii-нерюктяйский'],
        },
        {
          id: 'чакырский',
          name: 'Чакырский',
          color: '#99FFB8',
          fragments: FRAGMENTS_1934['чакырский'],
        },
        {
          id: 'i-бордонский',
          name: 'I Бордонский',
          color: '#E79FA0',
          fragments: FRAGMENTS_1934['i-бордонский'],
        },
        {
          id: 'iii-бордонский',
          name: 'III Бордонский',
          color: '#B1A43F',
          fragments: FRAGMENTS_1934['iii-бордонский'],
          info: {
            summary:
              'Выделился в отдельный наслег в 1893 году из Тюбя-Ороховского, Чукарского и Тойбохойского родов I Бордонского наслега.',
          },
        },
        {
          id: 'разделен-между-ii-жарханским-арылахским-и-тойбохойским',
          name: 'Разделен Между II Жарханским, Арылахским И Тойбохойским',
          color: '#CCEBFF',
          fragments: FRAGMENTS_1934['разделен-между-ii-жарханским-арылахским-и-тойбохойским'],
        },
        {
          id: 'хоринский',
          name: 'Хоринский',
          color: '#DDCCFF',
          fragments: FRAGMENTS_1934['хоринский'],
          info: {
            summary:
              '14 октября 1934 года в состав наслега вошла большая часть территории упразднённого Омот-Омотского наслега.',
          },
        },
        {
          id: 'кангаласский',
          name: 'Кангаласский',
          color: '#97AEBC',
          fragments: FRAGMENTS_1934['кангаласский'],
          info: {
            summary:
              '14 октября 1934 года в состав наслега вошла часть территории упразднённого Омот-Омотского наслега.',
          },
        },
        {
          id: 'мочусинский',
          name: 'Мочусинский',
          color: '#C68958',
          fragments: FRAGMENTS_1934['мочусинский'],
        },
        {
          id: 'кюкяйский',
          name: 'Кюкяйский',
          color: '#6B9194',
          fragments: FRAGMENTS_1934['кюкяйский'],
        },
        {
          id: 'сунтарский',
          name: 'Сунтарский',
          color: '#9F9190',
          fragments: FRAGMENTS_1934['сунтарский'],
          info: {
            summary: 'Образован в 1898 году из родов Сунтар-Абага, Сылай, Павлов и Айдага.',
          },
        },
        {
          id: 'хаданский',
          name: 'Хаданский',
          color: '#ABBEC1',
          fragments: FRAGMENTS_1934['хаданский'],
          info: {
            summary: 'Образован в 1898 году из родов Хадан, Карамда и Бордон.',
          },
        },
        {
          id: 'илимнирский',
          name: 'Илимнирский',
          color: '#956192',
          fragments: FRAGMENTS_1934['илимнирский'],
          info: {
            summary: 'часть 2 Бордонского насдега',
          },
        },
        {
          id: 'разделен-между-нахаринским-куокунинским-тойбохойским-и-арылахским',
          name: 'Разделен Между Нахаринским, Куокунинским, Тойбохойским И Арылахским',
          color: '#D4A5A5',
          fragments:
            FRAGMENTS_1934['разделен-между-нахаринским-куокунинским-тойбохойским-и-арылахским'],
        },
        {
          id: 'ii-бордонский',
          name: 'II Бордонский',
          color: '#8FBC8F',
          fragments: FRAGMENTS_1934['ii-бордонский'],
        },
        {
          id: 'арылахский',
          name: 'Арылахский',
          color: '#DAA520',
          fragments: FRAGMENTS_1934['арылахский'],
          info: {
            summary: 'присоединение терр. Чуукаар',
          },
        },
        {
          id: 'аллагинский',
          name: 'Аллагинский',
          color: '#D8BFD8',
          fragments: FRAGMENTS_1934['аллагинский'],
          info: {
            summary: 'Образован в 1934 году отделением территории от Сунтарского наслега.',
          },
        },
        {
          id: 'ii-жарханский',
          name: 'II Жарханский',
          color: '#5F9EA0',
          fragments: FRAGMENTS_1934['ii-жарханский'],
          info: {
            summary: 'присоединение терр. Чуукаар',
          },
        },
        {
          id: 'верхне-меитский',
          name: 'Верхне-Меитский',
          color: '#CD853F',
          fragments: FRAGMENTS_1934['верхне-меитский'],
        },
        {
          id: 'вилючанский',
          name: 'Вилючанский',
          color: '#708090',
          fragments: FRAGMENTS_1934['вилючанский'],
        },
        {
          id: 'нахарский',
          name: 'Нахарский',
          color: '#BC8F8F',
          fragments: FRAGMENTS_1934['нахарский'],
        },
        {
          id: 'куокунинский',
          name: 'Куокунинский',
          color: '#4682B4',
          fragments: FRAGMENTS_1934['куокунинский'],
          info: {
            summary: 'из части Тойбохойского, Бакамдинского, Арылахского и 2 Бордонского',
          },
        },
        {
          id: 'тойбохойский',
          name: 'Тойбохойский',
          color: '#DDA0DD',
          fragments: FRAGMENTS_1934['тойбохойский'],
        },
      ],
    },
  },
  1947: {
    internal: {
      title: 'Сунтарский район Якутской АССР',
      period: '1947 гг.',
      svgUrl: '/maps/main/main3.svg',
      territories: [
        {
          id: 'бутукайский',
          name: 'Бутукайский',
          color: '#7696FF',
          fragments: FRAGMENTS_1934['бутукайский'],
        },
        {
          id: 'тюбяй-жарханский',
          name: 'Тюбяй-Жарханский',
          color: '#FF9776',
          fragments: FRAGMENTS_1934['тюбяй-жарханский'],
          info: {
            summary:
              'Образован из Оюнского рода, части Батурского рода I Жарханского наслега и части Жуккоянского рода Тюбяйского наслега.',
          },
        },
        {
          id: 'милякинкий',
          name: 'Милякинкий',
          color: '#78C643',
          fragments: FRAGMENTS_1934['милякинкий'],
          info: {
            summary:
              'основная часть Тюбяйского наслега, “ Жарханского и ВерхнеМеитского наслегов на р.Ыгыатта',
          },
        },
        {
          id: 'тюбяйский',
          name: 'Тюбяйский',
          color: '#B597BD',
          fragments: FRAGMENTS_1934['тюбяйский'],
        },
        {
          id: 'ii-нерюктяйский',
          name: 'II Нерюктяйский',
          color: '#FFDD75',
          fragments: FRAGMENTS_1934['ii-нерюктяйский'],
        },
        {
          id: 'чакырский',
          name: 'Чакырский',
          color: '#99FFB8',
          fragments: FRAGMENTS_1934['чакырский'],
        },
        {
          id: 'i-бордонский',
          name: 'I Бордонский',
          color: '#E79FA0',
          fragments: FRAGMENTS_1934['i-бордонский'],
        },
        {
          id: 'iii-бордонский',
          name: 'III Бордонский',
          color: '#B1A43F',
          fragments: FRAGMENTS_1934['iii-бордонский'],
          info: {
            summary:
              'Выделился в отдельный наслег в 1893 году из Тюбя-Ороховского, Чукарского и Тойбохойского родов I Бордонского наслега.',
          },
        },
        {
          id: 'разделен-между-ii-жарханским-арылахским-и-тойбохойским',
          name: 'Разделен Между II Жарханским, Арылахским И Тойбохойским',
          color: '#CCEBFF',
          fragments: FRAGMENTS_1934['разделен-между-ii-жарханским-арылахским-и-тойбохойским'],
        },
        {
          id: 'хоринский',
          name: 'Хоринский',
          color: '#DDCCFF',
          fragments: FRAGMENTS_1934['хоринский'],
          info: {
            summary:
              '14 октября 1934 года в состав наслега вошла большая часть территории упразднённого Омот-Омотского наслега.',
          },
        },
        {
          id: 'кангаласский',
          name: 'Кангаласский',
          color: '#97AEBC',
          fragments: FRAGMENTS_1934['кангаласский'],
          info: {
            summary:
              '14 октября 1934 года в состав наслега вошла часть территории упразднённого Омот-Омотского наслега.',
          },
        },
        {
          id: 'мочусинский',
          name: 'Мочусинский',
          color: '#C68958',
          fragments: FRAGMENTS_1934['мочусинский'],
          info: {
            summary:
              '26 июня 1954 года наслег был упразднён и включён в состав Кутанинского наслега.',
          },
        },
        {
          id: 'кюкяйский',
          name: 'Кюкяйский',
          color: '#6B9194',
          fragments: FRAGMENTS_1934['кюкяйский'],
        },
        {
          id: 'сунтарский',
          name: 'Сунтарский',
          color: '#9F9190',
          fragments: FRAGMENTS_1934['сунтарский'],
          info: {
            summary: 'Образован в 1898 году из родов Сунтар-Абага, Сылай, Павлов и Айдага.',
          },
        },
        {
          id: 'хаданский',
          name: 'Хаданский',
          color: '#ABBEC1',
          fragments: FRAGMENTS_1934['хаданский'],
          info: {
            summary: 'Образован в 1898 году из родов Хадан, Карамда и Бордон.',
          },
        },
        {
          id: 'илимнирский',
          name: 'Илимнирский',
          color: '#956192',
          fragments: FRAGMENTS_1934['илимнирский'],
          info: {
            summary: 'часть 2 Бордонского насдега',
          },
        },
        {
          id: 'разделен-между-нахаринским-куокунинским-тойбохойским-и-арылахским',
          name: 'Разделен Между Нахаринским, Куокунинским, Тойбохойским И Арылахским',
          color: '#D4A5A5',
          fragments:
            FRAGMENTS_1934['разделен-между-нахаринским-куокунинским-тойбохойским-и-арылахским'],
        },
        {
          id: 'ii-бордонский',
          name: 'II Бордонский',
          color: '#8FBC8F',
          fragments: FRAGMENTS_1934['ii-бордонский'],
        },
        {
          id: 'арылахский',
          name: 'Арылахский',
          color: '#DAA520',
          fragments: FRAGMENTS_1934['арылахский'],
          info: {
            summary: 'присоединение терр. Чуукаар',
          },
        },
        {
          id: 'аллагинский',
          name: 'Аллагинский',
          color: '#D8BFD8',
          fragments: FRAGMENTS_1934['аллагинский'],
          info: {
            summary: 'Образован в 1934 году отделением территории от Сунтарского наслега.',
          },
        },
        {
          id: 'ii-жарханский',
          name: 'II Жарханский',
          color: '#5F9EA0',
          fragments: FRAGMENTS_1934['ii-жарханский'],
          info: {
            summary: 'присоединение терр. Чуукаар',
          },
        },
        {
          id: 'верхне-меитский',
          name: 'Верхне-Меитский',
          color: '#CD853F',
          fragments: FRAGMENTS_1934['верхне-меитский'],
          info: {
            summary:
              '26 июня 1954 года наслег был упразднён и включён в состав Вилючанского наслега.',
          },
        },
        {
          id: 'вилючанский',
          name: 'Вилючанский',
          color: '#708090',
          fragments: FRAGMENTS_1934['вилючанский'],
        },
        {
          id: 'нахарский',
          name: 'Нахарский',
          color: '#BC8F8F',
          fragments: FRAGMENTS_1934['нахарский'],
        },
        {
          id: 'куокунинский',
          name: 'Куокунинский',
          color: '#4682B4',
          fragments: FRAGMENTS_1934['куокунинский'],
          info: {
            summary: 'из части Тойбохойского, Бакамдинского, Арылахского и 2 Бордонского',
          },
        },
        {
          id: 'тойбохойский',
          name: 'Тойбохойский',
          color: '#DDA0DD',
          fragments: FRAGMENTS_1934['тойбохойский'],
        },
      ],
    },
  },
  1954: {
    internal: {
      title: 'Сунтарский район Якутской АССР',
      period: '1954 гг.',
      svgUrl: '/maps/main/main3.svg',
      territories: [
        {
          id: 'шеинский',
          name: 'Шеинский',
          color: '#7696FF',
          fragments: ['frag-003', 'frag-021'],
          info: {
            summary:
              'Образован 26 июня 1954 года объединением 2-го Нерюктяйского, Бутукайского и Тюбяй-Жарханского наслегов.',
          },
        },
        {
          id: 'тюбяйский',
          name: 'Тюбяйский',
          color: '#FF9776',
          fragments: ['frag-002', 'frag-025', 'frag-026'],
        },
        {
          id: 'чакырский',
          name: 'Чакырский',
          color: '#78C643',
          fragments: ['frag-030'],
        },
        {
          id: 'эльгяйский',
          name: 'Эльгяйский',
          color: '#B597BD',
          fragments: ['frag-016', 'frag-017', 'frag-020', 'frag-027', 'frag-028', 'frag-033'],
        },
        {
          id: 'кутанинский',
          name: 'Кутанинский',
          color: '#FFDD75',
          fragments: ['frag-018', 'frag-019', 'frag-022', 'frag-023'],
          info: {
            summary: 'Образован 26 июня 1954 года; в его состав включён Мочусинский наслег.',
          },
        },
        {
          id: 'сунтарский',
          name: 'Сунтарский',
          color: '#99FFB8',
          fragments: ['frag-015', 'frag-029', 'frag-031', 'frag-032'],
          info: {
            summary: 'Образован в 1898 году из родов Сунтар-Абага, Сылай, Павлов и Айдага.',
          },
        },
        {
          id: 'хаданский',
          name: 'Хаданский',
          color: '#E79FA0',
          fragments: ['frag-012', 'frag-013', 'frag-034'],
          info: {
            summary: 'Образован в 1898 году из родов Хадан, Карамда и Бордон.',
          },
        },
        {
          id: 'ii-бордонский',
          name: 'II Бордонский',
          color: '#B1A43F',
          fragments: ['frag-006', 'frag-014'],
          info: {
            summary: 'часть терр Куокунинского наслега - свор.терр.Тенкя',
          },
        },
        {
          id: 'арылахский-присоедтеррсовраллагинского-сымалаах',
          name: 'Арылахский',
          info: {
            summary: 'Присоединена территория современного Аллагинского наслега.',
          },
          color: '#CCEBFF',
          fragments: ['frag-004', 'frag-007'],
        },
        {
          id: 'ii-жарханский',
          name: 'II Жарханский',
          color: '#DDCCFF',
          fragments: ['frag-001', 'frag-024'],
          info: {
            summary: 'присоединение терр. Чуукаар',
          },
        },
        {
          id: 'вилючанский',
          name: 'Вилючанский',
          color: '#97AEBC',
          fragments: ['frag-008', 'frag-010'],
          info: {
            summary: '26 июня 1954 года в состав наслега был включён Верхне-Меитский наслег.',
          },
        },
        {
          id: 'крестяхский',
          name: 'Крестяхский',
          color: '#C68958',
          fragments: ['frag-005', 'frag-009'],
        },
        {
          id: 'тойбохойский',
          name: 'Тойбохойский',
          color: '#6B9194',
          fragments: ['frag-011'],
        },
      ],
    },
  },
  1956: {
    internal: {
      title: 'Ленинский район Якутской АССР',
      period: '1956 гг.',
      svgUrl: '/maps/main/main3.svg',
      territories: [
        {
          id: 'шеинский',
          name: 'Шеинский',
          color: '#7696FF',
          fragments: FRAGMENTS_1956['шеинский'],
          info: {
            summary:
              'Образован 26 июня 1954 года объединением 2-го Нерюктяйского, Бутукайского и Тюбяй-Жарханского наслегов.',
          },
        },
        {
          id: 'кюндяинский',
          name: 'Кюндяинский',
          color: '#FF9776',
          fragments: FRAGMENTS_1956['кюндяинский'],
        },
        {
          id: 'эльгяйский',
          name: 'Эльгяйский',
          color: '#78C643',
          fragments: FRAGMENTS_1956['эльгяйский'],
        },
        {
          id: 'кутанинский',
          name: 'Кутанинский',
          color: '#B597BD',
          fragments: FRAGMENTS_1956['кутанинский'],
          info: {
            summary: 'Образован 26 июня 1954 года; в его состав включён Мочусинский наслег.',
          },
        },
        {
          id: 'сунтарский',
          name: 'Сунтарский',
          color: '#FFDD75',
          fragments: FRAGMENTS_1956['сунтарский'],
          info: {
            summary: 'Образован в 1898 году из родов Сунтар-Абага, Сылай, Павлов и Айдага.',
          },
        },
        {
          id: 'хаданский',
          name: 'Хаданский',
          color: '#99FFB8',
          fragments: FRAGMENTS_1956['хаданский'],
          info: {
            summary: 'Образован в 1898 году из родов Хадан, Карамда и Бордон.',
          },
        },
        {
          id: 'ii-бордонский',
          name: 'II Бордонский',
          color: '#E79FA0',
          fragments: FRAGMENTS_1956['ii-бордонский'],
          info: {
            summary: 'часть терр Куокунинского наслега - свор.терр.Тенкя',
          },
        },
        {
          id: 'арылахский-присоедтеррсовраллагинского-сымалаах',
          name: 'Арылахский',
          info: {
            summary: 'Присоединена территория современного Аллагинского наслега.',
          },
          color: '#B1A43F',
          fragments: FRAGMENTS_1956['арылахский-присоедтеррсовраллагинского-сымалаах'],
        },
        {
          id: 'ii-жарханский',
          name: 'II Жарханский',
          color: '#CCEBFF',
          fragments: FRAGMENTS_1956['ii-жарханский'],
          info: {
            summary: 'присоединение терр. Чуукаар',
          },
        },
        {
          id: 'вилючанский',
          name: 'Вилючанский',
          color: '#DDCCFF',
          fragments: FRAGMENTS_1956['вилючанский'],
          info: {
            summary: '26 июня 1954 года в состав наслега был включён Верхне-Меитский наслег.',
          },
        },
        {
          id: 'крестяхский',
          name: 'Крестяхский',
          color: '#97AEBC',
          fragments: FRAGMENTS_1956['крестяхский'],
        },
        {
          id: 'тойбохойский',
          name: 'Тойбохойский',
          color: '#C68958',
          fragments: FRAGMENTS_1956['тойбохойский'],
        },
      ],
    },
  },
  1960: {
    internal: {
      title: 'Ленинский район Якутской АССР',
      period: '1960 гг.',
      svgUrl: '/maps/main/main3.svg',
      territories: [
        {
          id: 'шеинский',
          name: 'Шеинский',
          color: '#7696FF',
          fragments: FRAGMENTS_1956['шеинский'],
          info: {
            summary:
              'Образован 26 июня 1954 года объединением 2-го Нерюктяйского, Бутукайского и Тюбяй-Жарханского наслегов.',
          },
        },
        {
          id: 'кюндяинский',
          name: 'Кюндяинский',
          color: '#FF9776',
          fragments: FRAGMENTS_1956['кюндяинский'],
        },
        {
          id: 'эльгяйский',
          name: 'Эльгяйский',
          color: '#78C643',
          fragments: FRAGMENTS_1956['эльгяйский'],
        },
        {
          id: 'кутанинский',
          name: 'Кутанинский',
          color: '#B597BD',
          fragments: FRAGMENTS_1956['кутанинский'],
          info: {
            summary: 'Образован 26 июня 1954 года; в его состав включён Мочусинский наслег.',
          },
        },
        {
          id: 'сунтарский',
          name: 'Сунтарский',
          color: '#FFDD75',
          fragments: FRAGMENTS_1956['сунтарский'],
          info: {
            summary: 'Образован в 1898 году из родов Сунтар-Абага, Сылай, Павлов и Айдага.',
          },
        },
        {
          id: 'хаданский',
          name: 'Хаданский',
          color: '#99FFB8',
          fragments: FRAGMENTS_1956['хаданский'],
          info: {
            summary: 'Образован в 1898 году из родов Хадан, Карамда и Бордон.',
          },
        },
        {
          id: 'ii-бордонский',
          name: 'II Бордонский',
          color: '#E79FA0',
          fragments: FRAGMENTS_1956['ii-бордонский'],
          info: {
            summary: 'часть терр Куокунинского наслега - свор.терр.Тенкя',
          },
        },
        {
          id: 'арылахский-присоедтеррсовраллагинского-сымалаах',
          name: 'Арылахский',
          info: {
            summary: 'Присоединена территория современного Аллагинского наслега.',
          },
          color: '#B1A43F',
          fragments: FRAGMENTS_1956['арылахский-присоедтеррсовраллагинского-сымалаах'],
        },
        {
          id: 'ii-жарханский',
          name: 'II Жарханский',
          color: '#CCEBFF',
          fragments: FRAGMENTS_1956['ii-жарханский'],
        },
        {
          id: 'вилючанский',
          name: 'Вилючанский',
          color: '#DDCCFF',
          fragments: FRAGMENTS_1956['вилючанский'],
          info: {
            summary: '26 июня 1954 года в состав наслега был включён Верхне-Меитский наслег.',
          },
        },
        {
          id: 'крестяхский',
          name: 'Крестяхский',
          color: '#97AEBC',
          fragments: FRAGMENTS_1956['крестяхский'],
        },
        {
          id: 'тойбохойский',
          name: 'Тойбохойский',
          color: '#C68958',
          fragments: FRAGMENTS_1956['тойбохойский'],
        },
      ],
    },
  },
  1963: {
    external: {
      title: 'Ленинский район Якутской АССР',
      period: '1963 гг.',
      svgUrl: '/maps/external/1963.svg',
      territories: [
        {
          id: '1963-external',
          name: 'Ленинский район Якутской АССР',
          info: {
            summary:
              'Улус Вилюйского округа, выделившийся из более крупного административного деления к концу XIX века. Занимал восточную часть современного Сунтарского района.',
            facts: [
              { label: 'Округ', value: 'Вилюйский округ' },
              { label: 'Статус в 1963 г.', value: 'Улус' },
            ],
          },
        },
      ],
    },
    internal: {
      title: 'Ленинский район Якутской АССР',
      period: '1963-65 гг.',
      svgUrl: '/maps/main/main3.svg',
      territories: [
        {
          id: 'шеинский',
          name: 'Шеинский',
          color: '#7696FF',
          fragments: FRAGMENTS_1956['шеинский'],
          info: {
            summary:
              'Образован 26 июня 1954 года объединением 2-го Нерюктяйского, Бутукайского и Тюбяй-Жарханского наслегов.',
          },
        },
        {
          id: 'кюндяинский',
          name: 'Кюндяинский',
          color: '#FF9776',
          fragments: FRAGMENTS_1956['кюндяинский'],
        },
        {
          id: 'эльгяйский',
          name: 'Эльгяйский',
          color: '#78C643',
          fragments: FRAGMENTS_1956['эльгяйский'],
        },
        {
          id: 'кутанинский',
          name: 'Кутанинский',
          color: '#B597BD',
          fragments: FRAGMENTS_1956['кутанинский'],
          info: {
            summary: 'Образован 26 июня 1954 года; в его состав включён Мочусинский наслег.',
          },
        },
        {
          id: 'сунтарский',
          name: 'Сунтарский',
          color: '#FFDD75',
          fragments: FRAGMENTS_1956['сунтарский'],
          info: {
            summary: 'Образован в 1898 году из родов Сунтар-Абага, Сылай, Павлов и Айдага.',
          },
        },
        {
          id: 'хаданский',
          name: 'Хаданский',
          color: '#99FFB8',
          fragments: FRAGMENTS_1956['хаданский'],
          info: {
            summary: 'Образован в 1898 году из родов Хадан, Карамда и Бордон.',
          },
        },
        {
          id: 'ii-бордонский',
          name: 'II Бордонский',
          color: '#E79FA0',
          fragments: FRAGMENTS_1956['ii-бордонский'],
          info: {
            summary: 'часть терр Куокунинского наслега - свор.терр.Тенкя',
          },
        },
        {
          id: 'арылахский-присоедтеррсовраллагинского-сымалаах',
          name: 'Арылахский',
          info: {
            summary: 'Присоединена территория современного Аллагинского наслега.',
          },
          color: '#B1A43F',
          fragments: FRAGMENTS_1956['арылахский-присоедтеррсовраллагинского-сымалаах'],
        },
        {
          id: 'ii-жарханский',
          name: 'II Жарханский',
          color: '#CCEBFF',
          fragments: FRAGMENTS_1956['ii-жарханский'],
        },
        {
          id: 'вилючанский',
          name: 'Вилючанский',
          color: '#DDCCFF',
          fragments: FRAGMENTS_1956['вилючанский'],
          info: {
            summary: '26 июня 1954 года в состав наслега был включён Верхне-Меитский наслег.',
          },
        },
        {
          id: 'крестяхский',
          name: 'Крестяхский',
          color: '#97AEBC',
          fragments: FRAGMENTS_1956['крестяхский'],
        },
        {
          id: 'тойбохойский',
          name: 'Тойбохойский',
          color: '#C68958',
          fragments: FRAGMENTS_1956['тойбохойский'],
        },
      ],
    },
  },
  1966: {
    external: {
      title: 'Сунтарский район Якутской АССР',
      period: '1966 гг.',
      svgUrl: '/maps/external/1966.svg',
      territories: [
        {
          id: '1966-external',
          name: 'Сунтарский район Якутской АССР',
          info: {
            summary:
              'Улус Вилюйского округа, выделившийся из более крупного административного деления к концу XIX века. Занимал восточную часть современного Сунтарского района.',
            facts: [
              { label: 'Округ', value: 'Вилюйский округ' },
              { label: 'Статус в 1966 г.', value: 'Улус' },
            ],
          },
        },
      ],
    },
    internal: {
      title: 'Ленинский район Якутской АССР',
      period: '1966 гг.',
      svgUrl: '/maps/main/main3.svg',
      territories: [
        {
          id: 'шеинский',
          name: 'Шеинский',
          color: '#7696FF',
          fragments: ['frag-002', 'frag-003', 'frag-021', 'frag-025', 'frag-026'],
          info: {
            summary:
              'Образован 26 июня 1954 года объединением 2-го Нерюктяйского, Бутукайского и Тюбяй-Жарханского наслегов.',
          },
        },
        {
          id: 'кюндяинский',
          name: 'Кюндяинский',
          color: '#FF9776',
          fragments: ['frag-030'],
        },
        {
          id: 'эльгяйский',
          name: 'Эльгяйский',
          color: '#78C643',
          fragments: ['frag-016', 'frag-017', 'frag-020', 'frag-027', 'frag-028', 'frag-033'],
        },
        {
          id: 'кутанинский',
          name: 'Кутанинский',
          color: '#B597BD',
          fragments: ['frag-018', 'frag-019', 'frag-022', 'frag-023'],
          info: {
            summary: 'Образован 26 июня 1954 года; в его состав включён Мочусинский наслег.',
          },
        },
        {
          id: 'сунтарский',
          name: 'Сунтарский',
          color: '#FFDD75',
          fragments: ['frag-015', 'frag-029', 'frag-031', 'frag-032'],
          info: {
            summary: 'Образован в 1898 году из родов Сунтар-Абага, Сылай, Павлов и Айдага.',
          },
        },
        {
          id: 'хаданский',
          name: 'Хаданский',
          color: '#99FFB8',
          fragments: ['frag-012', 'frag-013', 'frag-034'],
          info: {
            summary: 'Образован в 1898 году из родов Хадан, Карамда и Бордон.',
          },
        },
        {
          id: 'ii-бордонский',
          name: 'II Бордонский',
          color: '#E79FA0',
          fragments: ['frag-006', 'frag-014'],
          info: {
            summary: 'часть терр Куокунинского наслега - свор.терр.Тенкя',
          },
        },
        {
          id: 'арылахский-присоедтеррсовраллагинского-сымалаах',
          name: 'Арылахский',
          info: {
            summary: 'Присоединена территория современного Аллагинского наслега.',
          },
          color: '#B1A43F',
          fragments: ['frag-004', 'frag-007'],
        },
        {
          id: 'ii-жарханский',
          name: 'II Жарханский',
          color: '#CCEBFF',
          fragments: ['frag-001', 'frag-024'],
        },
        {
          id: 'вилючанский',
          name: 'Вилючанский',
          color: '#DDCCFF',
          fragments: ['frag-008', 'frag-010'],
          info: {
            summary: '26 июня 1954 года в состав наслега был включён Верхне-Меитский наслег.',
          },
        },
        {
          id: 'куокунинский',
          name: 'Куокунинский',
          color: '#97AEBC',
          fragments: ['frag-005'],
        },
        {
          id: 'крестяхский',
          name: 'Крестяхский',
          color: '#C68958',
          fragments: ['frag-009'],
        },
        {
          id: 'тойбохойский',
          name: 'Тойбохойский',
          color: '#6B9194',
          fragments: ['frag-011'],
        },
      ],
    },
  },
  1967: {
    internal: {
      title: 'Ленинский район Якутской АССР',
      period: '1967 гг.',
      svgUrl: '/maps/main/main3.svg',
      territories: [
        {
          id: 'шеинский',
          name: 'Шеинский',
          color: '#7696FF',
          fragments: ['frag-002', 'frag-003', 'frag-021', 'frag-025', 'frag-026'],
          info: {
            summary:
              'Образован 26 июня 1954 года объединением 2-го Нерюктяйского, Бутукайского и Тюбяй-Жарханского наслегов.',
          },
        },
        {
          id: 'кюндяинский',
          name: 'Кюндяинский',
          color: '#FF9776',
          fragments: ['frag-030'],
        },
        {
          id: 'эльгяйский',
          name: 'Эльгяйский',
          color: '#78C643',
          fragments: ['frag-016', 'frag-017', 'frag-020', 'frag-027', 'frag-028', 'frag-033'],
        },
        {
          id: 'кутанинский',
          name: 'Кутанинский',
          color: '#B597BD',
          fragments: ['frag-018', 'frag-019', 'frag-022', 'frag-023'],
          info: {
            summary: 'Образован 26 июня 1954 года; в его состав включён Мочусинский наслег.',
          },
        },
        {
          id: 'сунтарский',
          name: 'Сунтарский',
          color: '#FFDD75',
          fragments: ['frag-015', 'frag-031', 'frag-032'],
          info: {
            summary: 'Образован в 1898 году из родов Сунтар-Абага, Сылай, Павлов и Айдага.',
          },
        },
        {
          id: 'кемпендяйский',
          name: 'Кемпендяйский',
          color: '#99FFB8',
          fragments: ['frag-029'],
        },
        {
          id: 'хаданский',
          name: 'Хаданский',
          color: '#E79FA0',
          fragments: ['frag-012', 'frag-013', 'frag-034'],
          info: {
            summary: 'Образован в 1898 году из родов Хадан, Карамда и Бордон.',
          },
        },
        {
          id: 'ii-бордонский',
          name: 'II Бордонский',
          color: '#B1A43F',
          fragments: ['frag-006', 'frag-014'],
          info: {
            summary: 'часть терр Куокунинского наслега - свор.терр.Тенкя',
          },
        },
        {
          id: 'арылахский-присоедтеррсовраллагинского-сымалаах',
          name: 'Арылахский',
          info: {
            summary: 'Присоединена территория современного Аллагинского наслега.',
          },
          color: '#CCEBFF',
          fragments: ['frag-004', 'frag-007'],
        },
        {
          id: 'жарханский',
          name: 'Жарханский',
          color: '#DDCCFF',
          fragments: ['frag-001'],
        },
        {
          id: 'мар-кюельский',
          name: 'Мар-Кюельский',
          color: '#97AEBC',
          fragments: ['frag-024'],
        },
        {
          id: 'вилючанский',
          name: 'Вилючанский',
          color: '#C68958',
          fragments: ['frag-008', 'frag-010'],
          info: {
            summary: '26 июня 1954 года в состав наслега был включён Верхне-Меитский наслег.',
          },
        },
        {
          id: 'куокунинский',
          name: 'Куокунинский',
          color: '#6B9194',
          fragments: ['frag-005'],
        },
        {
          id: 'крестяхский',
          name: 'Крестяхский',
          color: '#9F9190',
          fragments: ['frag-009'],
        },
        {
          id: 'тойбохойский',
          name: 'Тойбохойский',
          color: '#ABBEC1',
          fragments: ['frag-011'],
        },
      ],
    },
  },
  1973: {
    internal: {
      title: 'Ленинский район Якутской АССР',
      period: '1973 гг.',
      svgUrl: '/maps/main/main3.svg',
      territories: [
        {
          id: 'шеинский',
          name: 'Шеинский',
          color: '#7696FF',
          fragments: ['frag-002', 'frag-003', 'frag-021'],
          info: {
            summary:
              'Образован 26 июня 1954 года объединением 2-го Нерюктяйского, Бутукайского и Тюбяй-Жарханского наслегов.',
          },
        },
        {
          id: 'тюбяйский',
          name: 'Тюбяйский',
          color: '#FF9776',
          fragments: ['frag-025', 'frag-026'],
          info: {
            summary: 'с.Тюбяй',
          },
        },
        {
          id: 'кюндяинский',
          name: 'Кюндяинский',
          color: '#78C643',
          fragments: ['frag-030'],
        },
        {
          id: 'эльгяйский',
          name: 'Эльгяйский',
          color: '#B597BD',
          fragments: ['frag-016', 'frag-017', 'frag-020', 'frag-027', 'frag-028', 'frag-033'],
        },
        {
          id: 'кутанинский',
          name: 'Кутанинский',
          color: '#FFDD75',
          fragments: ['frag-018', 'frag-019', 'frag-022', 'frag-023'],
          info: {
            summary: 'Образован 26 июня 1954 года; в его состав включён Мочусинский наслег.',
          },
        },
        {
          id: 'сунтарский',
          name: 'Сунтарский',
          color: '#99FFB8',
          fragments: ['frag-015', 'frag-031', 'frag-032'],
          info: {
            summary: 'Образован в 1898 году из родов Сунтар-Абага, Сылай, Павлов и Айдага.',
          },
        },
        {
          id: 'кемпендяйский',
          name: 'Кемпендяйский',
          color: '#E79FA0',
          fragments: ['frag-029'],
        },
        {
          id: 'хаданский',
          name: 'Хаданский',
          color: '#B1A43F',
          fragments: ['frag-012', 'frag-013', 'frag-034'],
          info: {
            summary: 'Образован в 1898 году из родов Хадан, Карамда и Бордон.',
          },
        },
        {
          id: 'ii-бордонский',
          name: 'II Бордонский',
          color: '#CCEBFF',
          fragments: ['frag-006', 'frag-014'],
          info: {
            summary: 'часть терр Куокунинского наслега - свор.терр.Тенкя',
          },
        },
        {
          id: 'арылахский-присоедтеррсовраллагинского-сымалаах',
          name: 'Арылахский',
          info: {
            summary: 'Присоединена территория современного Аллагинского наслега.',
          },
          color: '#DDCCFF',
          fragments: ['frag-004', 'frag-007'],
        },
        {
          id: 'жарханский',
          name: 'Жарханский',
          color: '#97AEBC',
          fragments: ['frag-001'],
        },
        {
          id: 'мар-кюельский',
          name: 'Мар-Кюельский',
          color: '#C68958',
          fragments: ['frag-024'],
        },
        {
          id: 'вилючанский',
          name: 'Вилючанский',
          color: '#6B9194',
          fragments: ['frag-008', 'frag-010'],
          info: {
            summary: '26 июня 1954 года в состав наслега был включён Верхне-Меитский наслег.',
          },
        },
        {
          id: 'куокунинский',
          name: 'Куокунинский',
          color: '#9F9190',
          fragments: ['frag-005'],
        },
        {
          id: 'крестяхский',
          name: 'Крестяхский',
          color: '#ABBEC1',
          fragments: ['frag-009'],
        },
        {
          id: 'тойбохойский',
          name: 'Тойбохойский',
          color: '#956192',
          fragments: ['frag-011'],
        },
      ],
    },
  },
  1975: {
    internal: {
      title: 'Ленинский район Якутской АССР',
      period: '1975 гг.',
      svgUrl: '/maps/main/main3.svg',
      territories: [
        {
          id: 'шеинский',
          name: 'Шеинский',
          color: '#7696FF',
          fragments: ['frag-002', 'frag-003', 'frag-021'],
          info: {
            summary:
              'Образован 26 июня 1954 года объединением 2-го Нерюктяйского, Бутукайского и Тюбяй-Жарханского наслегов.',
          },
        },
        {
          id: 'тюбяйский',
          name: 'Тюбяйский',
          color: '#FF9776',
          fragments: ['frag-025', 'frag-026'],
          info: {
            summary: 'с.Тюбяй',
          },
        },
        {
          id: 'кюндяинский',
          name: 'Кюндяинский',
          color: '#78C643',
          fragments: ['frag-030'],
        },
        {
          id: 'эльгяйский',
          name: 'Эльгяйский',
          color: '#B597BD',
          fragments: ['frag-020', 'frag-027', 'frag-028', 'frag-033'],
        },
        {
          id: 'хоринский',
          name: 'Хоринский',
          color: '#FFDD75',
          fragments: ['frag-016', 'frag-017'],
          info: {
            summary:
              '14 октября 1934 года в состав наслега вошла большая часть территории упразднённого Омот-Омотского наслега.',
          },
        },
        {
          id: 'кутанинский',
          name: 'Кутанинский',
          color: '#99FFB8',
          fragments: ['frag-018', 'frag-019', 'frag-022', 'frag-023'],
          info: {
            summary: 'Образован 26 июня 1954 года; в его состав включён Мочусинский наслег.',
          },
        },
        {
          id: 'сунтарский',
          name: 'Сунтарский',
          color: '#E79FA0',
          fragments: ['frag-015', 'frag-031', 'frag-032'],
          info: {
            summary: 'Образован в 1898 году из родов Сунтар-Абага, Сылай, Павлов и Айдага.',
          },
        },
        {
          id: 'кемпендяйский',
          name: 'Кемпендяйский',
          color: '#B1A43F',
          fragments: ['frag-029'],
        },
        {
          id: 'хаданский',
          name: 'Хаданский',
          color: '#CCEBFF',
          fragments: ['frag-012', 'frag-013', 'frag-034'],
          info: {
            summary: 'Образован в 1898 году из родов Хадан, Карамда и Бордон.',
          },
        },
        {
          id: 'ii-бордонский',
          name: 'II Бордонский',
          color: '#DDCCFF',
          fragments: ['frag-006', 'frag-014'],
          info: {
            summary: 'часть терр Куокунинского наслега - свор.терр.Тенкя',
          },
        },
        {
          id: 'арылахский-присоедтеррсовраллагинского-сымалаах',
          name: 'Арылахский',
          info: {
            summary: 'Присоединена территория современного Аллагинского наслега.',
          },
          color: '#97AEBC',
          fragments: ['frag-004', 'frag-007'],
        },
        {
          id: 'жарханский',
          name: 'Жарханский',
          color: '#C68958',
          fragments: ['frag-001'],
        },
        {
          id: 'мар-кюельский',
          name: 'Мар-Кюельский',
          color: '#6B9194',
          fragments: ['frag-024'],
        },
        {
          id: 'вилючанский',
          name: 'Вилючанский',
          color: '#9F9190',
          fragments: ['frag-008', 'frag-010'],
          info: {
            summary: '26 июня 1954 года в состав наслега был включён Верхне-Меитский наслег.',
          },
        },
        {
          id: 'куокунинский',
          name: 'Куокунинский',
          color: '#ABBEC1',
          fragments: ['frag-005'],
        },
        {
          id: 'крестяхский',
          name: 'Крестяхский',
          color: '#956192',
          fragments: ['frag-009'],
        },
        {
          id: 'тойбохойский',
          name: 'Тойбохойский',
          color: '#D4A5A5',
          fragments: ['frag-011'],
        },
      ],
    },
  },
  1977: {
    internal: {
      title: 'Ленинский район Якутской АССР',
      period: '1977 гг.',
      svgUrl: '/maps/main/main3.svg',
      territories: [
        {
          id: 'шеинский',
          name: 'Шеинский',
          color: '#7696FF',
          fragments: ['frag-002', 'frag-003', 'frag-021'],
          info: {
            summary:
              'Образован 26 июня 1954 года объединением 2-го Нерюктяйского, Бутукайского и Тюбяй-Жарханского наслегов.',
          },
        },
        {
          id: 'тюбяйский',
          name: 'Тюбяйский',
          color: '#FF9776',
          fragments: ['frag-025', 'frag-026'],
          info: {
            summary: 'с.Тюбяй',
          },
        },
        {
          id: 'кюндяинский',
          name: 'Кюндяинский',
          color: '#78C643',
          fragments: ['frag-030'],
        },
        {
          id: 'эльгяйский',
          name: 'Эльгяйский',
          color: '#B597BD',
          fragments: ['frag-020', 'frag-027', 'frag-028', 'frag-033'],
        },
        {
          id: 'хоринский',
          name: 'Хоринский',
          color: '#FFDD75',
          fragments: ['frag-016', 'frag-017'],
          info: {
            summary:
              '14 октября 1934 года в состав наслега вошла большая часть территории упразднённого Омот-Омотского наслега.',
          },
        },
        {
          id: 'кутанинский',
          name: 'Кутанинский',
          color: '#99FFB8',
          fragments: ['frag-018', 'frag-019', 'frag-022', 'frag-023'],
          info: {
            summary: 'Образован 26 июня 1954 года; в его состав включён Мочусинский наслег.',
          },
        },
        {
          id: 'сунтарский',
          name: 'Сунтарский',
          color: '#E79FA0',
          fragments: ['frag-015', 'frag-031', 'frag-032'],
          info: {
            summary: 'Образован в 1898 году из родов Сунтар-Абага, Сылай, Павлов и Айдага.',
          },
        },
        {
          id: 'кемпендяйский',
          name: 'Кемпендяйский',
          color: '#B1A43F',
          fragments: ['frag-029'],
        },
        {
          id: 'хаданский',
          name: 'Хаданский',
          color: '#CCEBFF',
          fragments: ['frag-012', 'frag-013', 'frag-034'],
          info: {
            summary: 'Образован в 1898 году из родов Хадан, Карамда и Бордон.',
          },
        },
        {
          id: 'ii-бордонский',
          name: 'II Бордонский',
          color: '#DDCCFF',
          fragments: ['frag-006', 'frag-014'],
          info: {
            summary: 'часть терр Куокунинского наслега - свор.терр.Тенкя',
          },
        },
        {
          id: 'арылахский',
          name: 'Арылахский',
          color: '#97AEBC',
          fragments: ['frag-007'],
        },
        {
          id: 'аллагинский',
          name: 'Аллагинский',
          color: '#C68958',
          fragments: ['frag-004'],
        },
        {
          id: 'жарханский',
          name: 'Жарханский',
          color: '#6B9194',
          fragments: ['frag-001'],
        },
        {
          id: 'мар-кюельский',
          name: 'Мар-Кюельский',
          color: '#9F9190',
          fragments: ['frag-024'],
        },
        {
          id: 'вилючанский',
          name: 'Вилючанский',
          color: '#ABBEC1',
          fragments: ['frag-008', 'frag-010'],
          info: {
            summary: '26 июня 1954 года в состав наслега был включён Верхне-Меитский наслег.',
          },
        },
        {
          id: 'куокунинский',
          name: 'Куокунинский',
          color: '#956192',
          fragments: ['frag-005'],
        },
        {
          id: 'крестяхский',
          name: 'Крестяхский',
          color: '#D4A5A5',
          fragments: ['frag-009'],
        },
        {
          id: 'тойбохойский',
          name: 'Тойбохойский',
          color: '#8FBC8F',
          fragments: ['frag-011'],
        },
      ],
    },
  },
  1980: {
    internal: {
      title: 'Ленинский район Якутской АССР',
      period: '1980 гг.',
      svgUrl: '/maps/main/main3.svg',
      territories: [
        {
          id: 'шеинский',
          name: 'Шеинский',
          color: '#7696FF',
          fragments: ['frag-002', 'frag-003', 'frag-021'],
          info: {
            summary:
              'Образован 26 июня 1954 года объединением 2-го Нерюктяйского, Бутукайского и Тюбяй-Жарханского наслегов.',
          },
        },
        {
          id: 'тюбяйский',
          name: 'Тюбяйский',
          color: '#FF9776',
          fragments: ['frag-025', 'frag-026'],
          info: {
            summary: 'с.Тюбяй',
          },
        },
        {
          id: 'кюндяинский',
          name: 'Кюндяинский',
          color: '#78C643',
          fragments: ['frag-030'],
        },
        {
          id: 'эльгяйский',
          name: 'Эльгяйский',
          color: '#B597BD',
          fragments: ['frag-020', 'frag-027', 'frag-028', 'frag-033'],
        },
        {
          id: 'хоринский',
          name: 'Хоринский',
          color: '#FFDD75',
          fragments: ['frag-016', 'frag-017'],
          info: {
            summary:
              '14 октября 1934 года в состав наслега вошла большая часть территории упразднённого Омот-Омотского наслега.',
          },
        },
        {
          id: 'кутанинский',
          name: 'Кутанинский',
          color: '#99FFB8',
          fragments: ['frag-018', 'frag-019', 'frag-022', 'frag-023'],
          info: {
            summary: 'Образован 26 июня 1954 года; в его состав включён Мочусинский наслег.',
          },
        },
        {
          id: 'сунтарский',
          name: 'Сунтарский',
          color: '#E79FA0',
          fragments: ['frag-015', 'frag-032'],
          info: {
            summary: 'Образован в 1898 году из родов Сунтар-Абага, Сылай, Павлов и Айдага.',
          },
        },
        {
          id: 'туойдахский',
          name: 'Туойдахский',
          color: '#B1A43F',
          fragments: ['frag-031'],
        },
        {
          id: 'кемпендяйский',
          name: 'Кемпендяйский',
          color: '#CCEBFF',
          fragments: ['frag-029'],
        },
        {
          id: 'хаданский',
          name: 'Хаданский',
          color: '#DDCCFF',
          fragments: ['frag-012', 'frag-013', 'frag-034'],
          info: {
            summary: 'Образован в 1898 году из родов Хадан, Карамда и Бордон.',
          },
        },
        {
          id: 'ii-бордонский',
          name: 'II Бордонский',
          color: '#97AEBC',
          fragments: ['frag-006', 'frag-014'],
          info: {
            summary: 'часть терр Куокунинского наслега - свор.терр.Тенкя',
          },
        },
        {
          id: 'арылахский',
          name: 'Арылахский',
          color: '#C68958',
          fragments: ['frag-007'],
        },
        {
          id: 'аллагинский',
          name: 'Аллагинский',
          color: '#6B9194',
          fragments: ['frag-004'],
        },
        {
          id: 'жарханский',
          name: 'Жарханский',
          color: '#9F9190',
          fragments: ['frag-001'],
        },
        {
          id: 'мар-кюельский',
          name: 'Мар-Кюельский',
          color: '#ABBEC1',
          fragments: ['frag-024'],
        },
        {
          id: 'вилючанский',
          name: 'Вилючанский',
          color: '#956192',
          fragments: ['frag-008', 'frag-010'],
          info: {
            summary: '26 июня 1954 года в состав наслега был включён Верхне-Меитский наслег.',
          },
        },
        {
          id: 'куокунинский',
          name: 'Куокунинский',
          color: '#D4A5A5',
          fragments: ['frag-005'],
        },
        {
          id: 'крестяхский',
          name: 'Крестяхский',
          color: '#8FBC8F',
          fragments: ['frag-009'],
        },
        {
          id: 'тойбохойский',
          name: 'Тойбохойский',
          color: '#DAA520',
          fragments: ['frag-011'],
        },
      ],
    },
  },
  1992: {
    external: {
      title: 'Сунтарский улус Республики Саха (Якутия)',
      period: '1992 гг.',
      svgUrl: '/maps/external/1992.svg',
      territories: [
        {
          id: '1992-external',
          name: 'Сунтарский улус Республики Саха (Якутия)',
          info: {
            summary:
              'Улус Вилюйского округа, выделившийся из более крупного административного деления к концу XIX века. Занимал восточную часть современного Сунтарского района.',
            facts: [
              { label: 'Округ', value: 'Вилюйский округ' },
              { label: 'Статус в 1992 г.', value: 'Улус' },
            ],
          },
        },
      ],
    },
    internal: {
      title: 'Сунтарский улус (район)',
      period: '1992 гг.',
      svgUrl: '/maps/main/main3.svg',
      territories: [
        {
          id: 'шеинский',
          name: 'Шеинский',
          color: '#7696FF',
          fragments: ['frag-021'],
          info: {
            summary:
              'Образован 26 июня 1954 года объединением 2-го Нерюктяйского, Бутукайского и Тюбяй-Жарханского наслегов.',
          },
        },
        {
          id: 'тюбяйский',
          name: 'Тюбяйский',
          color: '#FF9776',
          fragments: ['frag-025', 'frag-026'],
        },
        {
          id: 'тюбяй-жарханский',
          name: 'Тюбяй-Жарханский',
          color: '#78C643',
          fragments: ['frag-002', 'frag-003'],
          info: {
            summary:
              'Образован из Оюнского рода, части Батурского рода I Жарханского наслега и части Жуккоянского рода Тюбяйского наслега.',
          },
        },
        {
          id: 'кюндяинский',
          name: 'Кюндяинский',
          color: '#B597BD',
          fragments: ['frag-030'],
        },
        {
          id: 'эльгяйский',
          name: 'Эльгяйский',
          color: '#FFDD75',
          fragments: ['frag-027', 'frag-028'],
        },
        {
          id: 'толонский',
          name: 'Толонский',
          color: '#99FFB8',
          fragments: ['frag-020', 'frag-033'],
        },
        {
          id: 'хоринский',
          name: 'Хоринский',
          color: '#E79FA0',
          fragments: ['frag-016', 'frag-017'],
          info: {
            summary:
              '14 октября 1934 года в состав наслега вошла большая часть территории упразднённого Омот-Омотского наслега.',
          },
        },
        {
          id: 'кутанинский',
          name: 'Кутанинский',
          color: '#B1A43F',
          fragments: ['frag-018', 'frag-019'],
          info: {
            summary: 'Образован 26 июня 1954 года; в его состав включён Мочусинский наслег.',
          },
        },
        {
          id: 'кюкяйский',
          name: 'Кюкяйский',
          color: '#CCEBFF',
          fragments: ['frag-022', 'frag-023'],
        },
        {
          id: 'сунтарский',
          name: 'Сунтарский',
          color: '#DDCCFF',
          fragments: ['frag-015', 'frag-032'],
          info: {
            summary: 'Образован в 1898 году из родов Сунтар-Абага, Сылай, Павлов и Айдага.',
          },
        },
        {
          id: 'туойдахский',
          name: 'Туойдахский',
          color: '#97AEBC',
          fragments: ['frag-031'],
        },
        {
          id: 'кемпендяйский',
          name: 'Кемпендяйский',
          color: '#C68958',
          fragments: ['frag-029'],
        },
        {
          id: 'хаданский',
          name: 'Хаданский',
          color: '#6B9194',
          fragments: ['frag-012', 'frag-013'],
          info: {
            summary: 'Образован в 1898 году из родов Хадан, Карамда и Бордон.',
          },
        },
        {
          id: 'илимнирский',
          name: 'Илимнирский',
          color: '#9F9190',
          fragments: ['frag-034'],
        },
        {
          id: 'бордонский',
          name: 'Бордонский',
          color: '#ABBEC1',
          fragments: ['frag-014'],
        },
        {
          id: 'тенкинский',
          name: 'Тенкинский',
          color: '#956192',
          fragments: ['frag-006'],
        },
        {
          id: 'арылахский',
          name: 'Арылахский',
          color: '#D4A5A5',
          fragments: ['frag-007'],
        },
        {
          id: 'аллагинский',
          name: 'Аллагинский',
          color: '#8FBC8F',
          fragments: ['frag-004'],
        },
        {
          id: 'жарханский',
          name: 'Жарханский',
          color: '#DAA520',
          fragments: ['frag-001'],
        },
        {
          id: 'мар-кюельский',
          name: 'Мар-Кюельский',
          color: '#5F9EA0',
          fragments: ['frag-024'],
        },
        {
          id: 'вилючанский',
          name: 'Вилючанский',
          color: '#CD853F',
          fragments: ['frag-010'],
          info: {
            summary: '26 июня 1954 года в состав наслега был включён Верхне-Меитский наслег.',
          },
        },
        {
          id: 'нахаринский',
          name: 'Нахаринский',
          color: '#708090',
          fragments: ['frag-008'],
        },
        {
          id: 'куокунинский',
          name: 'Куокунинский',
          color: '#BC8F8F',
          fragments: ['frag-005'],
        },
        {
          id: 'крестяхский',
          name: 'Крестяхский',
          color: '#4682B4',
          fragments: ['frag-009'],
        },
        {
          id: 'тойбохойский',
          name: 'Тойбохойский',
          color: '#DDA0DD',
          fragments: ['frag-011'],
        },
      ],
    },
  },
  2003: {
    internal: {
      title: 'Сунтарский улус (район)',
      period: '2003 гг.',
      svgUrl: '/maps/main/main3.svg',
      territories: [
        {
          id: 'шеинский',
          name: 'Шеинский',
          color: '#7696FF',
          fragments: ['frag-021'],
          info: {
            summary:
              'Образован 26 июня 1954 года объединением 2-го Нерюктяйского, Бутукайского и Тюбяй-Жарханского наслегов.',
          },
        },
        {
          id: 'тюбяйский',
          name: 'Тюбяйский',
          color: '#FF9776',
          fragments: ['frag-025', 'frag-026'],
        },
        {
          id: 'тюбяй-жарханский',
          name: 'Тюбяй-Жарханский',
          color: '#78C643',
          fragments: ['frag-002', 'frag-003'],
          info: {
            summary:
              'Образован из Оюнского рода, части Батурского рода I Жарханского наслега и части Жуккоянского рода Тюбяйского наслега.',
          },
        },
        {
          id: 'кюндяинский',
          name: 'Кюндяинский',
          color: '#B597BD',
          fragments: ['frag-030'],
        },
        {
          id: 'эльгяйский',
          name: 'Эльгяйский',
          color: '#FFDD75',
          fragments: ['frag-027', 'frag-028'],
        },
        {
          id: 'толонский',
          name: 'Толонский',
          color: '#99FFB8',
          fragments: ['frag-020', 'frag-033'],
        },
        {
          id: 'хоринский',
          name: 'Хоринский',
          color: '#E79FA0',
          fragments: ['frag-016', 'frag-017'],
          info: {
            summary:
              '14 октября 1934 года в состав наслега вошла большая часть территории упразднённого Омот-Омотского наслега.',
          },
        },
        {
          id: 'кутанинский',
          name: 'Кутанинский',
          color: '#B1A43F',
          fragments: ['frag-018', 'frag-019'],
          info: {
            summary: 'Образован 26 июня 1954 года; в его состав включён Мочусинский наслег.',
          },
        },
        {
          id: 'кюкяйский',
          name: 'Кюкяйский',
          color: '#CCEBFF',
          fragments: ['frag-022', 'frag-023'],
        },
        {
          id: 'сунтарский',
          name: 'Сунтарский',
          color: '#DDCCFF',
          fragments: ['frag-032'],
          info: {
            summary: 'Образован в 1898 году из родов Сунтар-Абага, Сылай, Павлов и Айдага.',
          },
        },
        {
          id: 'устьинский',
          name: 'Устьинский',
          color: '#97AEBC',
          fragments: ['frag-015'],
        },
        {
          id: 'туойдахский',
          name: 'Туойдахский',
          color: '#C68958',
          fragments: ['frag-031'],
        },
        {
          id: 'кемпендяйский',
          name: 'Кемпендяйский',
          color: '#6B9194',
          fragments: ['frag-029'],
        },
        {
          id: 'хаданский',
          name: 'Хаданский',
          color: '#9F9190',
          fragments: ['frag-012', 'frag-013'],
          info: {
            summary: 'Образован в 1898 году из родов Хадан, Карамда и Бордон.',
          },
        },
        {
          id: 'илимнирский',
          name: 'Илимнирский',
          color: '#ABBEC1',
          fragments: ['frag-034'],
        },
        {
          id: 'бордонский',
          name: 'Бордонский',
          color: '#956192',
          fragments: ['frag-014'],
        },
        {
          id: 'тенкинский',
          name: 'Тенкинский',
          color: '#D4A5A5',
          fragments: ['frag-006'],
        },
        {
          id: 'арылахский',
          name: 'Арылахский',
          color: '#8FBC8F',
          fragments: ['frag-007'],
        },
        {
          id: 'аллагинский',
          name: 'Аллагинский',
          color: '#DAA520',
          fragments: ['frag-004'],
        },
        {
          id: 'жарханский',
          name: 'Жарханский',
          color: '#5F9EA0',
          fragments: ['frag-001'],
        },
        {
          id: 'мар-кюельский',
          name: 'Мар-Кюельский',
          color: '#CD853F',
          fragments: ['frag-024'],
        },
        {
          id: 'вилючанский',
          name: 'Вилючанский',
          color: '#708090',
          fragments: ['frag-010'],
          info: {
            summary: '26 июня 1954 года в состав наслега был включён Верхне-Меитский наслег.',
          },
        },
        {
          id: 'нахаринский',
          name: 'Нахаринский',
          color: '#BC8F8F',
          fragments: ['frag-008'],
        },
        {
          id: 'куокунинский',
          name: 'Куокунинский',
          color: '#4682B4',
          fragments: ['frag-005'],
        },
        {
          id: 'крестяхский',
          name: 'Крестяхский',
          color: '#DDA0DD',
          fragments: ['frag-009'],
        },
        {
          id: 'тойбохойский',
          name: 'Тойбохойский',
          color: '#F5F09A',
          fragments: ['frag-011'],
        },
      ],
    },
  },
  2026: {
    external: {
      title: 'Сунтарский улус Республики Саха (Якутия)',
      period: '2026 гг.',
      svgUrl: '/maps/external/2026.svg',
      territories: [
        {
          id: '2026-external',
          name: 'Сунтарский улус Республики Саха (Якутия)',
          info: {
            summary:
              'Улус Вилюйского округа, выделившийся из более крупного административного деления к концу XIX века. Занимал восточную часть современного Сунтарского района.',
            facts: [
              { label: 'Округ', value: 'Вилюйский округ' },
              { label: 'Статус в 2026 г.', value: 'Улус' },
            ],
          },
        },
      ],
    },
    internal: {
      title: 'Сунтарский улус (район)',
      period: '2026 гг.',
      svgUrl: '/maps/main/main3.svg',
      territories: [
        {
          id: 'шеинский-с-шея',
          name: 'Шеинский',
          color: '#7696FF',
          fragments: ['frag-021'],
          info: {
            summary: 'с.Шея',
          },
        },
        {
          id: 'тюбяйский-стюбяй',
          name: 'Тюбяйский',
          color: '#FF9776',
          fragments: ['frag-025', 'frag-026'],
          info: {
            summary: 'с.Тюбяй',
          },
        },
        {
          id: 'тюбяй-жарханский',
          name: 'Тюбяй-Жарханский',
          color: '#78C643',
          fragments: ['frag-002', 'frag-003'],
          info: {
            summary:
              'Образован из Оюнского рода, части Батурского рода I Жарханского наслега и части Жуккоянского рода Тюбяйского наслега.',
          },
        },
        {
          id: 'кюндяинский',
          name: 'Кюндяинский',
          color: '#B597BD',
          fragments: ['frag-030'],
          info: {
            summary: 'с.Кюндяе',
          },
        },
        {
          id: 'эльгяйский',
          name: 'Эльгяйский',
          color: '#FFDD75',
          fragments: ['frag-027', 'frag-028'],
          info: {
            summary: 'с.Эльгяй',
          },
        },
        {
          id: 'толонский-столон',
          name: 'Толонский',
          color: '#99FFB8',
          fragments: ['frag-020', 'frag-033'],
          info: {
            summary: 'с.Толон',
          },
        },
        {
          id: 'хоринский-схоро',
          name: 'Хоринский',
          color: '#E79FA0',
          fragments: ['frag-016', 'frag-017'],
          info: {
            summary: 'с.Хоро',
          },
        },
        {
          id: 'кутанинский',
          name: 'Кутанинский',
          color: '#B1A43F',
          fragments: ['frag-018', 'frag-019'],
          info: {
            summary: 'Образован 26 июня 1954 года; в его состав включён Мочусинский наслег.',
          },
        },
        {
          id: 'кюкяйский-скюкяй',
          name: 'Кюкяйский',
          color: '#CCEBFF',
          fragments: ['frag-022', 'frag-023'],
          info: {
            summary: 'с.Кюкяй',
          },
        },
        {
          id: 'сунтарский',
          name: 'Сунтарский',
          color: '#DDCCFF',
          fragments: ['frag-032'],
          info: {
            summary: 'Образован в 1898 году из родов Сунтар-Абага, Сылай, Павлов и Айдага.',
          },
        },
        {
          id: 'кемпендяйский',
          name: 'Кемпендяйский',
          color: '#97AEBC',
          fragments: ['frag-029'],
          info: {
            summary: 'с.Кемпендяй',
          },
        },
        {
          id: 'туойдахский',
          name: 'Туойдахский',
          color: '#C68958',
          fragments: ['frag-031'],
        },
        {
          id: 'устьинский-сустье',
          name: 'Устьинский',
          color: '#6B9194',
          fragments: ['frag-015'],
          info: {
            summary: 'с.Устье',
          },
        },
        {
          id: 'хаданский',
          name: 'Хаданский',
          color: '#9F9190',
          fragments: ['frag-012', 'frag-013'],
          info: {
            summary: 'Образован в 1898 году из родов Хадан, Карамда и Бордон.',
          },
        },
        {
          id: 'илимнирский',
          name: 'Илимнирский',
          color: '#ABBEC1',
          fragments: ['frag-034'],
          info: {
            summary: 'с.Илимнир',
          },
        },
        {
          id: 'бордонский',
          name: 'Бордонский',
          color: '#956192',
          fragments: ['frag-014'],
          info: {
            summary: 'с.Сарданга',
          },
        },
        {
          id: 'тенкинский-стенкя',
          name: 'Тенкинский',
          color: '#D4A5A5',
          fragments: ['frag-006'],
          info: {
            summary: 'с.Тенкя',
          },
        },
        {
          id: 'арылахский',
          name: 'Арылахский',
          color: '#8FBC8F',
          fragments: ['frag-007'],
          info: {
            summary: 'с.Усун-Кюель',
          },
        },
        {
          id: 'аллагинский',
          name: 'Аллагинский',
          color: '#DAA520',
          fragments: ['frag-004'],
          info: {
            summary: 'с.Аллага',
          },
        },
        {
          id: 'жарханский',
          name: 'Жарханский',
          color: '#5F9EA0',
          fragments: ['frag-001'],
          info: {
            summary: 'с.Арылах',
          },
        },
        {
          id: 'мар-кюельский',
          name: 'Мар-Кюельский',
          color: '#CD853F',
          fragments: ['frag-024'],
          info: {
            summary: 'с.Мар-Кюель',
          },
        },
        {
          id: 'вилючанский',
          name: 'Вилючанский',
          color: '#708090',
          fragments: ['frag-010'],
          info: {
            summary: '26 июня 1954 года в состав наслега был включён Верхне-Меитский наслег.',
          },
        },
        {
          id: 'нахаринский',
          name: 'Нахаринский',
          color: '#BC8F8F',
          fragments: ['frag-008'],
          info: {
            summary: 'с.Нахара',
          },
        },
        {
          id: 'куокунинский',
          name: 'Куокунинский',
          color: '#4682B4',
          fragments: ['frag-005'],
          info: {
            summary: 'с.Куокуну',
          },
        },
        {
          id: 'крестяхский',
          name: 'Крестяхский',
          color: '#DDA0DD',
          fragments: ['frag-009'],
          info: {
            summary: 'с.Крестях',
          },
        },
        {
          id: 'тойбохойский',
          name: 'Тойбохойский',
          color: '#F5F09A',
          fragments: ['frag-011'],
          info: {
            summary: 'с.Тойбохой',
          },
        },
      ],
    },
  },
};
export function getAtlasView(year, mode) {
  const yearEntry = ATLAS_BY_YEAR[year];
  const view = yearEntry?.[mode];
  if (view) return { ...view, mode, placeholder: false };

  return {
    title: 'Границы уточняются',
    period: `${year} гг.`,
    mode,
    territories: [
      {
        id: `placeholder-${year}-${mode}`,
        name: 'Данные для этого вида ещё не оцифрованы',
        color: '#DCD7CF',
        d: PLACEHOLDER_D,
      },
    ],
    placeholder: true,
  };
}

// Какие виды вообще доступны для года (нужно, чтобы понимать,
// стоит ли предлагать переключатель, а не только для рендера).
export function getAvailableModes(year) {
  const yearEntry = ATLAS_BY_YEAR[year] || {};
  return {
    external: Boolean(yearEntry.external),
    internal: Boolean(yearEntry.internal),
  };
}
