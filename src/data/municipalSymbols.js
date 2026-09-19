import flagDoc from './municipal-symbols/flag.pdf';
import denSuntaraResolution from './municipal-symbols/den-suntara-resolution.pdf';
import glavySuntarskogo from './municipal-symbols/glavy-suntarskogo-1801-1917.pdf';
import glavyHochinskogo from './municipal-symbols/glavy-hochinskogo-1899-1915.pdf';
import starostyNaslegov from './municipal-symbols/starosty-naslegov-1892-1917.pdf';
import kulubaByybarygar from './municipal-symbols/kuluba-byybarygar.pdf';
import pervyyGolova from './municipal-symbols/pervyy-golova.pdf';
import ulusuKimSalaybytay from './municipal-symbols/1922-ulusu-kim-salaybytay.pdf';
import suntaarUlusunTeriliite from './municipal-symbols/suntaar-ulusun-teriliite.pdf';
import rodovyeUpravleniya from './municipal-symbols/1824-rodovyh-upravleniy.pdf';
import spisokDolzhnostnyhLic from './municipal-symbols/1897-spisok-inorodcheskih-dolzhnostnyh-lic.pdf';

export const FLAG_DOCUMENT = { title: 'Флаг Сунтарского улуса', href: flagDoc };

export const DEN_SUNTARA_DOCUMENT = {
  title: 'О назначении дня Сунтарского улуса',
  href: denSuntaraResolution,
};

export const SUNTAAR_TERILIITE_DOCUMENT = {
  title: 'Сунтаар улууhун тэриллиитэ',
  href: suntaarUlusunTeriliite,
};

export const REGISTRY_DOCUMENTS = [
  { title: 'Главы Сунтарского улуса в 1801-1917 гг', href: glavySuntarskogo },
  { title: 'Главы Хочинского улуса в 1899-1915 гг', href: glavyHochinskogo },
  { title: 'Старосты наслегов в 1892-1917 гг', href: starostyNaslegov },
  { title: 'Кулуба быыбарыгар бэриллибит андаҕар', href: kulubaByybarygar },
  { title: 'Первый Голова Сунтарского улуса', href: pervyyGolova },
  { title: '1922 сыллаахха улууhу ким салайбытай', href: ulusuKimSalaybytay },
  { title: '1824г. Родовых управлений родоначальники', href: rodovyeUpravleniya },
  { title: '1897г. Список инородческих должностных лиц', href: spisokDolzhnostnyhLic },
];
