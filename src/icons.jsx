// Небольшой набор line-art иконок для наград и организаций.
// Не претендуют на точное повторение векторов из Figma (там сложные
// многослойные иконки из иконостека Iconex/Solar/Fluent) — это compact
// стилизованные аналоги той же тематики, чтобы блоки легко было
// продолжать наполнять через JSON без похода в дизайн-файл за каждой иконкой.

const stroke = {
  stroke: '#2C2822',
  strokeWidth: 2,
  fill: 'none',
  strokeLinecap: 'round',
  strokeLinejoin: 'round',
};

const Medal = () => (
  <svg width="32" height="32" viewBox="0 0 32 32" {...stroke}>
    <circle cx="16" cy="20" r="8" />
    <path d="M12 4l4 9 4-9" />
    <path d="M13 12l-2 6M19 12l2 6" />
  </svg>
);

const Diploma = () => (
  <svg width="32" height="32" viewBox="0 0 32 32" {...stroke}>
    <rect x="4" y="5" width="24" height="17" rx="2" />
    <path d="M4 9h24" />
    <path d="M11 26l1.5-4h7L21 26" />
    <path d="M12.5 22v4M19.5 22v4" />
  </svg>
);

const Mail = () => (
  <svg width="32" height="32" viewBox="0 0 32 32" {...stroke}>
    <rect x="4" y="7" width="24" height="18" rx="2" />
    <path d="M4 9l12 9 12-9" />
  </svg>
);

const Cup = () => (
  <svg width="32" height="32" viewBox="0 0 32 32" {...stroke}>
    <path d="M9 5h14v9a7 7 0 0 1-14 0V5z" />
    <path d="M9 8H5a4 4 0 0 0 4 6M23 8h4a4 4 0 0 1-4 6" />
    <path d="M16 21v4M12 28h8" />
  </svg>
);

const Briefcase = () => (
  <svg width="32" height="32" viewBox="0 0 32 32" {...stroke}>
    <rect x="3" y="10" width="26" height="17" rx="2" />
    <path d="M11 10V7a2 2 0 0 1 2-2h6a2 2 0 0 1 2 2v3" />
    <path d="M3 17h26" />
  </svg>
);

const Building = () => (
  <svg width="32" height="32" viewBox="0 0 32 32" {...stroke}>
    <path d="M6 28V13l10-7 10 7v15" />
    <path d="M3 28h26" />
    <path d="M12 28v-8h8v8" />
  </svg>
);

const Flag = () => (
  <svg width="32" height="32" viewBox="0 0 32 32" {...stroke}>
    <path d="M8 4v24" />
    <path d="M8 5h16l-4 6 4 6H8" />
  </svg>
);

const Archive = () => (
  <svg width="32" height="32" viewBox="0 0 32 32" {...stroke}>
    <rect x="4" y="5" width="24" height="7" rx="1.5" />
    <path d="M6 12v13a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V12" />
    <path d="M13 17h6" />
  </svg>
);

const ICONS = {
  medal: Medal,
  diploma: Diploma,
  mail: Mail,
  cup: Cup,
  briefcase: Briefcase,
  building: Building,
  flag: Flag,
  archive: Archive,
};

export default function AwardIcon({ name }) {
  const Cmp = ICONS[name] || Medal;
  return <Cmp />;
}
