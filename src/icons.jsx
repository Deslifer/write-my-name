// Небольшой набор line-art иконок для наград и организаций.
// Не претендуют на точное повторение векторов из Figma (там сложные
// многослойные иконки из иконостека Iconex/Solar/Fluent) — это compact
// стилизованные аналоги той же тематики, чтобы блоки легко было
// продолжать наполнять через JSON без похода в дизайн-файл за каждой иконкой.

import { Cup32Icon } from './assets/icons/Cup32Icon';
import { Diploma32Icon } from './assets/icons/Diploma32Icon';
import { Flag32Icon } from './assets/icons/Flag32Icon';
import { Harp32Icon } from './assets/icons/Harp32Icon';
import { Mail32Icon } from './assets/icons/Mail32Icon';
import { Medal32Icon } from './assets/icons/Medal32Icon';
import { Mortarboard32Icon } from './assets/icons/Mortarboard32Icon';
import { Paper32Icon } from './assets/icons/Paper32Icon';

const stroke = {
  stroke: '#2C2822',
  strokeWidth: 2,
  fill: 'none',
  strokeLinecap: 'round',
  strokeLinejoin: 'round',
};

const ICONS = {
  medal: Medal32Icon,
  diploma: Diploma32Icon,
  mail: Mail32Icon,
  cup: Cup32Icon,
  mortarboard: Mortarboard32Icon,
  harp: Harp32Icon,
  flag: Flag32Icon,
  paper: Paper32Icon,
};

export default function AwardIcon({ name }) {
  const Cmp = ICONS[name] || Medal;
  return <Cmp />;
}
