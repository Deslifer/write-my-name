import { publicAssetUrl } from '../publicAssetUrl.js';
// Обложки лежат в src/assets/images/books/ — отдельной папкой для порядка.
// Автоподхвата нет: добавили файл — импортируйте его тут явно и укажите
// в поле cover нужной книги. Без cover карточка/детальная страница
// покажет PlaceholderPhoto.

import coverNashiDostizheniya2009 from '../assets/images/books/наши достижения в юблейном году (2).jpg';
import titlepageNashiDostizheniya2009 from '../assets/images/books/наши достижения в юблейном году данные.jpg';
import coverNashiDostizheniya2010 from '../assets/images/books/2009-2010 достижения.jpg';
import coverOgoAymah from '../assets/images/books/Оҕо-аймах биһигэр умнуллубат сылларбыт.jpg';
import coverNapishiImyaMoeSheya from '../assets/images/books/напиши имя моё (шеинская).jpg';
import coverHramMuz from '../assets/images/books/Храм муз на Сунтарской земле.jpg';
import coverSuntarMoyaZemlya from '../assets/images/books/Сунтар - моя земля.jpg';
import coverSuntarOtVeka from '../assets/images/books/СУНТАР от века к веку.jpg';
import coverSuntarProshloeNastoyashee from '../assets/images/books/Сунтар прошлое настоящее будущее.jpg';
import coverVolostnoyBiblioteke100 from '../assets/images/books/Сунтарской волостной библиотеке - 100 лет.jpg';
import coverSuntaarUluusNorot from '../assets/images/books/Сунтаар улууһугар норуот үөрэҕэриитин сайдыыта.jpg';
import coverSurahsaSuoh from '../assets/images/books/Сураҕа суох сүтүөхпүт суоҕа.jpg';
import coverTimofeevTereshkinBiobibl from '../assets/images/books/Тимофеев-Терешкин М.Н. ыйынньык.jpg';
import coverPredannyeDetyam from '../assets/images/books/преданные детям.jpg';
import coverVestnikiPobedy from '../assets/images/books/Вестники великой победы.jpg';
import coverKyhylToloon from '../assets/images/books/Кыһыл Толоон.jpg';
import coverTimofeevTereshkinNaRubezhe from '../assets/images/books/Михаил Николаевич Тимофеев-Терешкин на рубеже двух эпох.jpg';
import coverSuntarVRakurseVremeni from '../assets/images/books/Сунтар в ракурсе времени.jpg';
import coverNapishiImyaMoeBilyuchan from '../assets/images/books/напиши имя моё (билючан).jpg';
import coverSuntarskayaNarodnayaShkola from '../assets/images/books/Сунтарская народная школа.jpg';
import coverPutevoditel from '../assets/images/books/Путеводитель по сунтарскому улусу.jpg';
import coverPervayaUlusnayaShkola from '../assets/images/books/Первая улусная школа Якутии.jpg';
import coverUtuoDyala1 from '../assets/images/books/Үтүө дьыала ситимэ быстыбат I.jpg';
import coverUtuoDyala2 from '../assets/images/books/Үтүө дьыала ситимэ быстыбат II.jpg';
import coverYaSkazitelSlepoy from '../assets/images/books/Я, сказитель слепой, Вижу древней земли пробуждение.jpg';
import coverNarodnyTeatrSbornik from '../assets/images/books/сунтаарга народнай театр маҥнайгы хардыылара.jpg';
import coverUlitsaNaKotoroy from '../assets/images/books/Улица, на которой я живу.jpg';
import coverKalendar1 from '../assets/images/books/сунтаар улууһун бэлиэ күннэрэ 2001-2007.jpg';
import coverKalendar2 from '../assets/images/books/сунтаар улууһун бэлиэ күннэрэ 2008.jpg';
import coverKalendar3 from '../assets/images/books/сунтаар улууһун бэлиэ күннэрэ 2009.jpg';
import coverKalendar4 from '../assets/images/books/сунтаар улууһун бэлиэ күннэрэ 2010.jpg';
import coverKalendar5 from '../assets/images/books/сунтаар улууһун бэлиэ күннэрэ 2011.jpg';
import coverKalendar6 from '../assets/images/books/сунтаар улууһун бэлиэ күннэрэ 2012.jpg';
import coverKalendar7 from '../assets/images/books/сунтаар улууһун бэлиэ күннэрэ 2013.jpg';
import coverKalendar8 from '../assets/images/books/сунтаар улууһун бэлиэ күннэрэ 2014.jpg';
import coverKalendar9 from '../assets/images/books/сунтаар улууһун бэлиэ күннэрэ 2015.jpg';
import coverKalendar10 from '../assets/images/books/сунтаар улууһун бэлиэ күннэрэ 2016.jpg';
import coverKalendar11 from '../assets/images/books/сунтаар улууһун бэлиэ күннэрэ 2017.jpg';
import coverKalendar12 from '../assets/images/books/сунтаар улууһун бэлиэ күннэрэ 2018.jpg';
import coverKalendar13 from '../assets/images/books/Сунтаар улууһун бэлиэ күннэрэ 2019.jpg';
import coverKalendar14 from '../assets/images/books/Сунтаар улууһун бэлиэ күннэрэ 2020.jpg';
import coverKalendar15 from '../assets/images/books/Сунтаар улууһун бэлиэ күннэрэ 2021.jpg';
import coverKalendar16 from '../assets/images/books/Сунтаар улууһун бэлиэ күннэрэ 2022.jpg';
import coverKalendar17 from '../assets/images/books/Сунтаар улууһун бэлиэ күннэрэ 2023.jpg';
import coverSuntarskyUlusVPechati from '../assets/images/books/сунтарский улус в печати.jpg';
import coverSuntarskyUlusKraevedenie from '../assets/images/books/Сунтарский улус (район) Республики Саха (Якутия).jpg';
import coverVoImyaZhizni from '../assets/images/books/Во имя жизни.jpg';
import coverSuntarskyUlusIstoriya from '../assets/images/books/Сунтарский улус история экономика культура фольклор.jpg';
import coverKatehizis from '../assets/images/books/Катихизис.jpg';
import coverNaslegi1 from '../assets/images/books/аллыҥа нэһилиэгэ.jpg';
import coverNaslegi2 from '../assets/images/books/арыылаах нэһилиэгэ.jpg';
import coverNaslegi3 from '../assets/images/books/бордоҥ нэһилиэгэ.jpg';
import coverNaslegi4 from '../assets/images/books/бүлүүчээн нэһилиэгэ.jpg';
import coverNaslegi6 from '../assets/images/books/илимниир нэһилиэгэ.jpg';
import coverNaslegi7 from '../assets/images/books/кириэстээх нэһилиэгэ.jpg';
import coverNaslegi8 from '../assets/images/books/куокуну нэһилиэгэ.jpg';
import coverNaslegi9 from '../assets/images/books/кутана нэһилиэгэ .jpg';
import coverNaslegi10 from '../assets/images/books/күндэйэ нэһилиэгэ.jpg';
import coverNaslegi11 from '../assets/images/books/күүкэй нэһилиэгэ.jpg';
import coverNaslegi12 from '../assets/images/books/кэмпэндээйи нэһилиэгэ.jpg';
import coverNaslegi13 from '../assets/images/books/маар-күөл нэһилиэгэ.jpg';
import coverNaslegi14 from '../assets/images/books/наахара нэһилиэгэ.jpg';
import coverNaslegi15 from '../assets/images/books/сиэйэ нэһилиэгэ.jpg';
import coverNaslegi16 from '../assets/images/books/сунтаар нэһилиэгэ.jpg';
import coverNaslegi17 from '../assets/images/books/тойбохой нэһилиэгэ.jpg';
import coverNaslegi18 from '../assets/images/books/толоон нэһилиэгэ.jpg';
import coverNaslegi19 from '../assets/images/books/туойдаах нэһилиэгэ.jpg';
import coverNaslegi20 from '../assets/images/books/түбэй нэһилиэгэ.jpg';
import coverNaslegi21 from '../assets/images/books/түбэй-дьаархаҥ нэһилиэгэ.jpg';
import coverNaslegi22 from '../assets/images/books/тэҥкэ нэһилиэгэ.jpg';
import coverNaslegi23 from '../assets/images/books/устье нэһилиэгэ.jpg';
import coverNaslegi24 from '../assets/images/books/хадан нэһилиэгэ.jpg';
import coverNaslegi25 from '../assets/images/books/хоро нэһилиэгэ.jpg';
import coverNaslegi26 from '../assets/images/books/элгээйи нэһилиэгэ.jpg';

import coverNashiDostizheniya2010Data from '../assets/images/books/Наши достижен 2009-2010.jpg';
import coverOgoAymahData from '../assets/images/books/Оҕо-аймах биһигэр умнуллубат сылларбыт данные.jpg';
import coverNapishiImyaMoeSheyaData from '../assets/images/books/напиши имя моё (шеинская) данные.jpg';
import coverHramMuzData from '../assets/images/books/Храм муз на Сунтарской земле данные.jpg';
import coverSuntarMoyaZemlyaData from '../assets/images/books/Сунтар - моя земля данные.jpg';
import coverSuntarOtVekaData from '../assets/images/books/СУНТАР от века к веку данные.jpg';
import coverSuntarProshloeNastoyasheeData from '../assets/images/books/Сунтар прошлое настоящее будущее данные.jpg';
import coverVolostnoyBiblioteke100Data from '../assets/images/books/Сунтарской волостной библиотеке - 100 лет данные.jpg';
import coverSuntaarUluusNorotData from '../assets/images/books/Сунтаар улууһугар норуот үөрэҕэриитин сайдыыта данные.jpg';
import coverSurahsaSuohData from '../assets/images/books/Сураҕа суох сүтүөхпүт суоҕа данные.jpg';
import coverTimofeevTereshkinBiobiblData from '../assets/images/books/Тимофеев-Терешкин М.Н. ыйынньык данные.jpg';
import coverPredannyeDetyamData from '../assets/images/books/преданные детям__predannye-detyam.jpg';
import coverVestnikiPobedyData from '../assets/images/books/Вестники великой победы данные.jpg';
import coverKyhylToloonData from '../assets/images/books/Кыһыл Толоон данные.jpg';
import coverTimofeevTereshkinNaRubezheData from '../assets/images/books/Михаил Николаевич Тимофеев-Терешкин на рубеже двух эпох данные.jpg';
import coverSuntarVRakurseVremeniData from '../assets/images/books/Сунтар в ракурсе времени данные.jpg';
import coverNapishiImyaMoeBilyuchanData from '../assets/images/books/напиши имя моё (билючан) данные.jpg';
import coverSuntarskayaNarodnayaShkolaData from '../assets/images/books/Сунтарская народная школа данные.jpg';
import coverPutevoditelData from '../assets/images/books/путеводитель по сунтарскому улусу данные.jpg';
import coverPervayaUlusnayaShkolaData from '../assets/images/books/Первая улусная школа Якутии данные.jpg';
import coverUtuoDyala1Data from '../assets/images/books/Үтүө дьыала ситимэ быстыбат I данные.jpg';
import coverUtuoDyala2Data from '../assets/images/books/Үтүө дьыала ситимэ быстыбат II данные.jpg';
import coverYaSkazitelSlepoyData from '../assets/images/books/Я, сказитель слепой, Вижу древней земли пробуждение данные.jpg';
import coverNarodnyTeatrSbornikData from '../assets/images/books/сунтаарга народнай театр маҥнайгы хардыылара данные.jpg';
import coverUlitsaNaKotoroyData from '../assets/images/books/Улица, на которой я живу данные.jpg';
import coverKalendar1Data from '../assets/images/books/сунтаар улууһун бэлиэ күннэрэ 2001-2007 данные.jpg';
import coverKalendar2Data from '../assets/images/books/сунтаар улууһун бэлиэ күннэрэ 2008 данные.jpg';
import coverKalendar3Data from '../assets/images/books/сунтаар улууһун бэлиэ күннэрэ 2009 данные.jpg';
import coverKalendar4Data from '../assets/images/books/сунтаар улууһун бэлиэ күннэрэ 2010 данные.jpg';
import coverKalendar5Data from '../assets/images/books/сунтаар улууһун бэлиэ күннэрэ 2011 данные.jpg';
import coverKalendar6Data from '../assets/images/books/сунтаар улууһун бэлиэ күннэрэ 2012 данные.jpg';
import coverKalendar7Data from '../assets/images/books/сунтаар улууһун бэлиэ күннэрэ 2013 данные.jpg';
import coverKalendar8Data from '../assets/images/books/сунтаар улууһун бэлиэ күннэрэ 2014 данные.jpg';
import coverKalendar9Data from '../assets/images/books/сунтаар улууһун бэлиэ күннэрэ 2015 данные.jpg';
import coverKalendar10Data from '../assets/images/books/сунтаар улууһун бэлиэ күннэрэ 2016 данные.jpg';
import coverKalendar11Data from '../assets/images/books/сунтаар улууһун бэлиэ күннэрэ 2017 данные.jpg';
import coverKalendar12Data from '../assets/images/books/сунтаар улууһун бэлиэ күннэрэ 2018 данные.jpg';
import coverKalendar13Data from '../assets/images/books/Сунтаар улууһун бэлиэ күннэрэ 2019 данные.jpg';
import coverKalendar14Data from '../assets/images/books/Сунтаар улууһун бэлиэ күннэрэ 2020 данные.jpg';
import coverKalendar15Data from '../assets/images/books/Сунтаар улууһун бэлиэ күннэрэ 2021 данные.jpg';
import coverKalendar16Data from '../assets/images/books/Сунтаар улууһун бэлиэ күннэрэ 2022 данные.jpg';
import coverKalendar17Data from '../assets/images/books/Сунтаар улууһун бэлиэ күннэрэ 2023 данные.jpg';
import coverSuntarskyUlusVPechatiData from '../assets/images/books/сунтарский улус в печати данные.jpg';
import coverSuntarskyUlusKraevedenieData from '../assets/images/books/Сунтарский улус (район) Республики Саха (Якутия) данные.jpg';
import coverVoImyaZhizniData from '../assets/images/books/Во имя жизни данные.jpg';
import coverSuntarskyUlusIstoriyaData from '../assets/images/books/Сунтарский улус история экономика культура фольклор данные.jpg';
import coverKatehizisData from '../assets/images/books/Катихизис данные.jpg';
import coverNaslegi1Data from '../assets/images/books/аллыҥа нэһилиэгэ данные.jpg';
import coverNaslegi2Data from '../assets/images/books/арыылаах нэһилиэгэ данные.jpg';
import coverNaslegi3Data from '../assets/images/books/бордоҥ нэһилиэгэ данные.jpg';
import coverNaslegi4Data from '../assets/images/books/бүлүүчээн нэһилиэгэ данные.jpg';
import coverNaslegi6Data from '../assets/images/books/илимниир нэһилиэгэ данные.jpg';
import coverNaslegi7Data from '../assets/images/books/кириэстээх нэһилиэгэ данные.jpg';
import coverNaslegi8Data from '../assets/images/books/куокуну нэһилиэгэ данные.jpg';
import coverNaslegi9Data from '../assets/images/books/кутана нэһилиэгэ данные.jpg';
import coverNaslegi10Data from '../assets/images/books/күндэйэ нэһилиэгэ данные.jpg';
import coverNaslegi11Data from '../assets/images/books/күүкэй нэһилиэгэ данные.jpg';
import coverNaslegi12Data from '../assets/images/books/кэмпэндээйи нэһилиэгэ данные.jpg';
import coverNaslegi13Data from '../assets/images/books/маар-күөл нэһилиэгэ данные.jpg';
import coverNaslegi14Data from '../assets/images/books/наахара нэһилиэгэ данные.jpg';
import coverNaslegi15Data from '../assets/images/books/сиэйэ нэһилиэгэ данные.jpg';
import coverNaslegi16Data from '../assets/images/books/сунтаар нэһилиэгэ данные.jpg';
import coverNaslegi17Data from '../assets/images/books/тойбохой нэһилиэгэ данные.jpg';
import coverNaslegi18Data from '../assets/images/books/толоон нэһилиэгэ данные.jpg';
import coverNaslegi19Data from '../assets/images/books/туойдаах нэһилиэгэ данные.jpg';
import coverNaslegi20Data from '../assets/images/books/түбэй нэһилиэгэ данные.jpg';
import coverNaslegi21Data from '../assets/images/books/түбэй-дьаархаҥ нэһилиэгэ данные.jpg';
import coverNaslegi22Data from '../assets/images/books/тэҥкэ нэһилиэгэ данные.jpg';
import coverNaslegi23Data from '../assets/images/books/устье нэһилиэгэ данные.jpg';
import coverNaslegi24Data from '../assets/images/books/хадан нэһилиэгэ данные.jpg';
import coverNaslegi25Data from '../assets/images/books/хоро нэһилиэгэ данные.jpg';
import coverNaslegi26Data from '../assets/images/books/элгээйи нэһилиэгэ данные.jpg';

import coverPervayaShkola2 from '../assets/images/books/Первая улусная школа Якутии 2 часть.jpg';
import coverPervayaShkola2Data from '../assets/images/books/Первая улусная школа Якутии 2 часть данные.jpg';

export const AUTHORSHIP_TYPES = [
  { id: 'author-compiler', label: 'Автор и автор-составитель' },
  { id: 'scientific-editor', label: 'Научный редактор' },
  { id: 'contributor', label: 'Помощь в составлении, предоставление материалов' },
  { id: 'editor-compiler', label: 'Редактор и редактор-составитель' },
  { id: 'compiler', label: 'Составитель, участие в составлении' },
  { id: 'idea', label: 'Идея, предложение и инициатива издания' },
  { id: 'articles-in-books', label: 'Статьи в книгах' },
  { id: 'consultant', label: 'Консультант в издании' },
  { id: 'articles-in-newspapers', label: 'Статьи в газетах' },
  { id: 'unpublished', label: 'Неизданные материалы' },
];

// Серии — например, ежегодный отчёт или коллекция буклетов по наслегам,
// выходившие несколько раз. У книги, которая входит в серию, указывается
// seriesId; в списке публикаций такие книги схлопываются в одну карточку
// серии (название серии, диапазон годов, число выпусков).
export const SERIES = [
  {
    id: 'nashi-dostizheniya-series',
    title: 'Серия отчётов «Наши достижения»',
    authors: 'Яковлев А.Е.',
  },
  {
    id: 'utuo-dyala-series',
    title: 'Үтүө дьыала ситимэ быстыбат (в 2 частях)',
    authors: 'Яковлев А.Е., Васильев А.И., Иванова З.В., Васильев А.К.',
  },
  {
    id: 'kalendar-series',
    title: 'Календарь знаменательных дат Сунтарского улуса',
    authors: 'Яковлев А.Е., Чирикова Л.В.',
  },
  {
    id: 'naslegi-series',
    title: 'Серия «Улуус нэhилиэктэрэ»',
    authors: 'Улусная типография, 2006',
  },
  {
    id: 'pervaya-shkola-series',
    title: 'Первая улусная школа Якутии',
    authors: 'Составители разных лет',
  },
];

export const BOOKS = [
  {
    id: 'suntar-ot-veka',
    title: 'Сунтар от века к веку: очерки истории села',
    authors: 'А.Е. Яковлев, Н.К. Кузьмина',
    authorshipType: 'author-compiler',
    year: 2014,
    place: 'Якутск',
    publisher: 'Дани-Алмас',
    pages: 160,
    udk: '908(571.56-22)(091)',
    bbk: '26.89(Рос.Яку-2) Я47',
    cover: coverSuntarOtVeka,
    images: [coverSuntarOtVeka, coverSuntarOtVekaData],
  },
  {
    id: 'napishi-imya-moe-sheya',
    title:
      '«Напиши имя моё…» (Метрические книги Шеинской Георгиевской церкви Сунтарского улуса): Сборник архивных документов',
    authors: 'сост. А.Е. Яковлев',
    authorshipType: 'author-compiler',
    year: 2019,
    place: 'Якутск',
    pages: 496,
    publisher: 'Муниципальный архив муниципального района «Сунтарский улус (район)»',
    udk: '930.25:908(571.56-22) (093.2)',
    bbk: '63.3(2Рос.Яку-2)5я43 Н27',
    cover: coverNapishiImyaMoeSheya,
    images: [coverNapishiImyaMoeSheya, coverNapishiImyaMoeSheyaData],
  },
  {
    id: 'hram-muz',
    title: 'Храм муз на Сунтарской земле: 70 лет музейного движения в Сунтарском улусе',
    authors: 'Составитель А.Е. Яковлев',
    authorshipType: 'author-compiler',
    year: 2019,
    place: 'Сунтар',
    pages: 496,
    udk: '069.8:908(571.56)',
    bbk: '79.1(2 Рос.Яку)',
    cover: coverHramMuz,
    images: [coverHramMuz, coverHramMuzData],
  },
  {
    id: 'nashi-dostizheniya-2009',
    title:
      'Наши достижения в юбилейном году: Достижения воспитанников Сунтарского центра детского творчества в 2008/9 учебном году',
    authors: 'Автор-составитель А.Е. Яковлев',
    authorshipType: 'author-compiler',
    seriesId: 'nashi-dostizheniya-series',
    year: 2009,
    place: 'Сунтар',
    publisher: 'МОУ ДОД Сунтарский Центр детского творчества',
    pages: 32,
    udk: '371:374.1(571.56.-37)',
    bbk: '74.200.587(2Рос.Яку) Н37',
    cover: coverNashiDostizheniya2009,
    images: [coverNashiDostizheniya2009, titlepageNashiDostizheniya2009],
  },
  {
    id: 'nashi-dostizheniya-2010',
    title:
      'Наши достижения в 2009/10 учебном году: Достижения воспитанников Сунтарского Центра детского творчества',
    authors: 'Автор-составитель А.Е. Яковлев',
    authorshipType: 'author-compiler',
    year: 2010,
    place: 'Сунтар',
    pages: 40,
    udk: '371:374.1(571.56.-37)',
    bbk: '74.200.587(2Рос.Яку) Н37',
    seriesId: 'nashi-dostizheniya-series',
    cover: coverNashiDostizheniya2010,
    images: [coverNashiDostizheniya2010, coverNashiDostizheniya2010Data],
  },
  {
    id: 'ogo-aymah',
    title:
      'Оҕо-аймах биһигэр умнуллубат сылларбыт... (Сунтаардааҕы оҕо дьоҕурун сайыннарар киин тэриллибитэ 50 сылыгар ананар)',
    authors: 'Хомуйан оҥордо А.Е. Яковлев',
    authorshipType: 'author-compiler',
    year: 2009,
    place: 'Сунтаар',
    pages: 76,
    udk: '371:374(571.56)',
    bbk: '74.200.587(2 Рос.Яку) О39',
    cover: coverOgoAymah,
    images: [coverOgoAymah, coverOgoAymahData],
  },
  {
    id: 'suntar-moya-zemlya',
    title: 'Сунтар – моя земля: учеб. пособие по курсу «Родной край» для учащихся 5 кл.',
    authors:
      'Л.А. Архипова, В.П. Афанасьева, Т.Ф. Божедонова, О.М. Кривошапкина, С.Г. Мартынова, В.И. Мордовская, Т.Б. Семенова, А.Е. Яковлев',
    authorshipType: 'author-compiler',
    year: 2010,
    place: 'Якутск',
    publisher: 'Офсет',
    pages: 132,
    udk: '908(571.56-37)(075.3)',
    bbk: '26.89(2Рос.Яку-5)я721',
    cover: coverSuntarMoyaZemlya,
    images: [coverSuntarMoyaZemlya, coverSuntarMoyaZemlyaData],
  },
  {
    id: 'suntar-proshloe-nastoyashee',
    title: 'Сунтар: прошлое, настоящее, будущее',
    authors: 'Сунтарская средняя общеобразовательная школа №1 имени А.П. Павлова; НОУ «Эврика»',
    authorshipType: 'scientific-editor',
    year: 2009,
    place: 'Якутск',
    pages: 184,
    udk: '908(571.56-2)',
    bbk: '26.89(2 Рос.Яку-5)',
    description:
      'Научный редактор — А.Е. Яковлев. Директор школы А.С. Матвеев, руководитель проекта А.В. Антонова. Персонифицированный взгляд на историю села Сунтар — каждый период представлен через жизнь одного человека или через призму одного события.',
    cover: coverSuntarProshloeNastoyashee,
    images: [coverSuntarProshloeNastoyashee, coverSuntarProshloeNastoyasheeData],
  },
  {
    id: 'suntaar-uluus-norot',
    title: 'Сунтаар улууһугар норуот үөрэҕириитин сайдыыта',
    authors: 'хомуйан оҥорон, бэчээккэ бэлэмнээтилэр',
    authorshipType: 'contributor',
    year: 2009,
    place: 'Дьокуускай',
    publisher: 'Бичик',
    pages: 272,
    udk: '37(571.56-37)(091)',
    bbk: '74(2Рос.Яку-5)',
    description: 'За помощь в поиске материалов авторы благодарят А.Е. Яковлева, Т.В. Григорьеву.',
    cover: coverSuntaarUluusNorot,
    images: [coverSuntaarUluusNorot, coverSuntaarUluusNorotData],
  },
  {
    id: 'surahsa-suoh',
    title: '«Сураҕа суох сүтүөхпут суоҕа...»',
    authorshipType: 'contributor',
    year: 2010,
    place: 'Сунтаар',
    pages: 140,
    udk: '94.(571.56-37) «1941/1945»-054/65',
    bbk: '63.3(2Рос.Яку) 622.7890',
    description:
      'Ахтыылары, матырыйааллары, хаартысканы көмөлөспүттэргэ, ол иһигэр А.Е. Яковлевка, библиотека коллектива махталын биллэрэр.',
    cover: coverSurahsaSuoh,
    images: [coverSurahsaSuoh, coverSurahsaSuohData],
  },
  {
    id: 'volostnoy-biblioteke-100',
    title: 'Сунтарской волостной библиотеке – 100 лет',
    authorshipType: 'contributor',
    year: 2020,
    place: 'Якутск',
    publisher: 'Чопчу',
    pages: 184,
    udk: '027.53(571.56-37)(091)(082)',
    bbk: '78.33(2 Рос.Яку-5)я43',
    description:
      'За помощь в подготовке материалов благодарность муниципальному архиву Сунтарского улуса (заведующий А.Е. Яковлев).',
    cover: coverVolostnoyBiblioteke100,
    images: [coverVolostnoyBiblioteke100, coverVolostnoyBiblioteke100Data],
  },
  {
    id: 'suntarsky-ulus-v-pechati',
    title: 'Сунтарский улус в печати: история и современность (XVIII – начало XXI вв.)',
    authors:
      'сост. В.Н. Павлова, Л.В. Чирикова, Н.К. Кузьмина, М.Я. Федорова; отв. за вып. Т.Н. Иванова',
    authorshipType: 'contributor',
    year: 2007,
    place: 'Якутск',
    publisher: 'Бичик',
    pages: 416,
    udk: '016(571.56-37)',
    bbk: '91.9:26.89(2Рос.Яку-5) С90',
    cover: coverSuntarskyUlusVPechati,
    images: [coverSuntarskyUlusVPechati, coverSuntarskyUlusVPechatiData],
  },
  {
    id: 'suntarsky-ulus-kraevedenie',
    title:
      'Сунтарский улус (район) Республики Саха (Якутия): справочные материалы по краеведению',
    authors:
      'Л.А. Архипова, В.П. Афанасьева, О.М. Кривошапкина, С.Г. Мартынова, Т.Б. Семёнова, В.И. Сергучёв, С.Е. Фёдорова, А.Е. Яковлев, С.Б. Яковлева; сост., науч. ред. О.М. Кривошапкина',
    authorshipType: 'author-compiler',
    year: 2010,
    place: 'Якутск',
    publisher: 'Изд-во ИПКРО РС (Я)',
    pages: 60,
    udk: '912.44(574.56-37)',
    bbk: '26.89(2Рос.Яку-5)я6 С89',
    description:
      'Справочные материалы по краеведению предназначены для учащихся, учителей и для широкого круга читателей.',
    externalUrl: publicAssetUrl('/documents/books/Suntarski_ulus_LQ.pdf'),
    cover: coverSuntarskyUlusKraevedenie,
    images: [coverSuntarskyUlusKraevedenie, coverSuntarskyUlusKraevedenieData],
  },
  {
    id: 'vestniki-pobedy',
    title:
      'Вестники Великой Победы – Кыайыыны ынырбыт суруктар: письма, дневники, блокноты фронтовых лет Сунтарского района',
    authors: 'Составитель Н.К. Кузьмина. Редактор А.Е. Яковлев',
    authorshipType: 'editor-compiler',
    year: 2015,
    place: 'Якутск',
    publisher: 'Компания «Дани-Алмас»',
    pages: 248,
    udk: '94(571.56)«1941/1945»',
    bbk: '63.3(2Рос.Яку)622.78',
    cover: coverVestnikiPobedy,
    images: [coverVestnikiPobedy, coverVestnikiPobedyData],
  },
  {
    id: 'timofeev-tereshkin-na-rubezhe',
    title:
      'Тимофеев-Терешкин М.Н. На рубеже двух эпох: Воспоминания, научные труды, статьи, письма, произведения',
    authors:
      'Составитель Н.В. Михалева-Сайа. Редакторы: Н.К. Кузьмина, Н.С. Степанова, А.Е. Яковлев',
    authorshipType: 'editor-compiler',
    year: 2013,
    place: 'Якутск',
    publisher: 'Смик-Мастер. Полиграфия',
    pages: 616,
    udk: '957.156(081)+929Тимофеев-Терешкин',
    bbk: '63.3(2Рос.Яку)',
    cover: coverTimofeevTereshkinNaRubezhe,
    images: [coverTimofeevTereshkinNaRubezhe, coverTimofeevTereshkinNaRubezheData],
  },
  {
    id: 'predannye-detyam',
    title:
      'Преданные детям. Педагоги дополнительного образования Сунтарского улуса: Биографический справочник',
    authorshipType: 'editor-compiler',
    year: 2009,
    place: 'Сунтар',
    pages: 88,
    udk: '371.12:374.31(571.56-37)',
    bbk: '74.200.587(2Рос.Яку)',
    cover: coverPredannyeDetyam,
    images: [coverPredannyeDetyam, coverPredannyeDetyamData],
  },
  {
    id: 'suntar-v-rakurse-vremeni',
    title: 'Сунтар в ракурсе Времени: [факты, события, люди]',
    authors:
      'Ред. коллегия: Тихонов В.И., Филиппов Э.Е. Редактор-составитель летописи Яковлев А.Е., Кузьмина Н.К.',
    authorshipType: 'editor-compiler',
    publisher: 'Администрация МР «Сунтарский улус (район)», Администрация МО «Сунтарский наслег»',
    cover: coverSuntarVRakurseVremeni,
    images: [coverSuntarVRakurseVremeni, coverSuntarVRakurseVremeniData],
  },
  {
    id: 'kyhyl-toloon',
    title: 'Кыһыл Толоон: нэһилиэк 90 сылыгар ананар',
    authors: 'А.Е. Самойлов. Редакторы: А.Н. Шадринова, А.Е. Яковлев',
    authorshipType: 'editor-compiler',
    year: 2007,
    place: 'Дьокуускай',
    pages: 192,
    udk: '908 (571.56)',
    bbk: '26.89 (2Рос. Яку) Т 52',
    cover: coverKyhylToloon,
    images: [coverKyhylToloon, coverKyhylToloonData],
  },
  {
    id: 'timofeev-tereshkin-biobibl',
    title: 'Михаил Николаевич Тимофеев-Терешкин (1883–1957): биобиблиографический ыйынньык',
    authors: 'хомуйан оҥордулар Н.К. Кузьмина, Л.В. Чирикова; редактор А.Е. Яковлев',
    authorshipType: 'editor-compiler',
    publisher: 'ГУП «Сунтарская улусная типография»',
    udk: '016:929 Тимофеев-Терешкин',
    bbk: '91.9:83 Т41',
    cover: coverTimofeevTereshkinBiobibl,
    images: [coverTimofeevTereshkinBiobibl, coverTimofeevTereshkinBiobiblData],
  },
  {
    id: 'narodny-teatr-sbornik',
    title: 'Первые шаги народного театра в Сунтаре (1961–1976 гг.)',
    authors:
      'Составители: А.Е. Яковлев, А.В. Антонова, Л.П. Степанова. Редакторы: И.И. Юрганова, И.Н. Сивцева, С.Н. Максимова',
    authorshipType: 'compiler',
    year: 2008,
    place: 'Сунтаар',
    publisher: 'Якутский край',
    pages: 76,
    udk: '792.2.03(571.56-37)(093)',
    bbk: '85.334.3(2Рос.Яку-5)л6',
    description:
      'Серия «Муниципальные архивы Республики Саха (Якутия)». ISBN 978-5-89053-152-0. Издано Департаментом по архивному делу Республики Саха (Якутия).',
    cover: coverNarodnyTeatrSbornik,
    images: [coverNarodnyTeatrSbornik, coverNarodnyTeatrSbornikData],
  },
  {
    id: 'utuo-dyala-1',
    title:
      'Үтүө дьыала ситимэ быстыбат: Сунтаар нэhилиэгэр тыа хаhаайыстыбатын сайдыытын кэрчик кэмнэрэ. Ч. 1',
    authors: 'Хомуйан оҥордулар А.Е. Яковлев, А.И. Васильев, З.В. Иванова, А.К. Васильев',
    authorshipType: 'compiler',
    year: 2018,
    place: 'Дьокуускай',
    publisher: 'Чопчу',
    pages: 488,
    udk: '63(571.56-37)(091)',
    bbk: '4(2Рос.Яку-5)',
    seriesId: 'utuo-dyala-series',
    cover: coverUtuoDyala1,
    images: [coverUtuoDyala1, coverUtuoDyala1Data],
  },
  {
    id: 'utuo-dyala-2',
    title:
      'Үтүө дьыала ситимэ быстыбат: Сунтаар нэhилиэгэр тыа хаhаайыстыбатын сайдыытын кэрчик кэмнэрэ. Ч. 2',
    authors: 'Хомуйан оҥордулар А.Е. Яковлев, А.И. Васильев, З.В. Иванова, А.К. Васильев',
    authorshipType: 'compiler',
    year: 2018,
    place: 'Дьокуускай',
    publisher: 'Чопчу',
    pages: 432,
    udk: '63(571.56-37)(091)',
    bbk: '4(2Рос.Яку-5)',
    seriesId: 'utuo-dyala-series',
    cover: coverUtuoDyala2,
    images: [coverUtuoDyala2, coverUtuoDyala2Data],
  },
  {
    id: 'ya-skazitel-slepoy',
    title:
      '«Я, сказитель слепой, Вижу древней земли пробуждение…»: К 130-летию М.Н. Тимофеева-Терешкина',
    authors: 'Составители: А.Е. Яковлев, Н.К. Кузьмина. Редактор: Т.Н. Иванова',
    authorshipType: 'compiler',
    year: 2013,
    place: 'Сунтар',
    publisher: 'Улусная типография',
    pages: 60,
    udk: '929Тимофеев-Терешкин',
    bbk: '66.3(2Рос.Яку)6-8Тимофеев-Терешкин',
    cover: coverYaSkazitelSlepoy,
    images: [coverYaSkazitelSlepoy, coverYaSkazitelSlepoyData],
  },
  {
    id: 'kalendar-1',
    title: 'Сунтаар улууһун бэлиэ күннэрин кэрдиис кэмэ. 2001–2007',
    authors: 'Составители: Яковлев А.Е., Чирикова Л.В.',
    authorshipType: 'compiler',
    year: 2006,
    seriesId: 'kalendar-series',
    cover: coverKalendar1,
    images: [coverKalendar1, coverKalendar1Data],
  },
  {
    id: 'kalendar-2',
    title: 'Сунтаар улууһун бэлиэ күннэрин кэрдиис кэмэ. 2008',
    authors: 'Составители: Яковлев А.Е., Чирикова Л.В.',
    authorshipType: 'compiler',
    year: 2007,
    seriesId: 'kalendar-series',
    cover: coverKalendar2,
    images: [coverKalendar2, coverKalendar2Data],
  },
  {
    id: 'kalendar-3',
    title: 'Сунтаар улууһун бэлиэ күннэрин кэрдиис кэмэ. 2009',
    authors: 'Составители: Яковлев А.Е., Чирикова Л.В.',
    authorshipType: 'compiler',
    year: 2008,
    seriesId: 'kalendar-series',
    cover: coverKalendar3,
    images: [coverKalendar3, coverKalendar3Data],
  },
  {
    id: 'kalendar-4',
    title: 'Сунтаар улууһун бэлиэ күннэрин кэрдиис кэмэ. 2010',
    authors: 'Составители: Яковлев А.Е., Чирикова Л.В.',
    authorshipType: 'compiler',
    year: 2010,
    seriesId: 'kalendar-series',
    cover: coverKalendar4,
    images: [coverKalendar4, coverKalendar4Data],
  },
  {
    id: 'kalendar-5',
    title: 'Сунтаар улууһун бэлиэ күннэрин кэрдиис кэмэ. 2011',
    authors: 'Составители: Яковлев А.Е., Чирикова Л.В.',
    authorshipType: 'compiler',
    year: 2010,
    seriesId: 'kalendar-series',
    cover: coverKalendar5,
    images: [coverKalendar5, coverKalendar5Data],
  },
  {
    id: 'kalendar-6',
    title: 'Сунтаар улууһун бэлиэ күннэрин кэрдиис кэмэ. 2012',
    authors: 'Составители: Яковлев А.Е., Чирикова Л.В.',
    authorshipType: 'compiler',
    year: 2011,
    seriesId: 'kalendar-series',
    cover: coverKalendar6,
    images: [coverKalendar6, coverKalendar6Data],
  },
  {
    id: 'kalendar-7',
    title: 'Сунтаар улууһун бэлиэ күннэрин кэрдиис кэмэ. 2013',
    authors: 'Составители: Яковлев А.Е., Чирикова Л.В.',
    authorshipType: 'compiler',
    year: 2013,
    seriesId: 'kalendar-series',
    cover: coverKalendar7,
    images: [coverKalendar7, coverKalendar7Data],
  },
  {
    id: 'kalendar-8',
    title: 'Сунтаар улууһун бэлиэ күннэрин кэрдиис кэмэ. 2014',
    authors: 'Составители: Яковлев А.Е., Чирикова Л.В.',
    authorshipType: 'compiler',
    year: 2013,
    seriesId: 'kalendar-series',
    cover: coverKalendar8,
    images: [coverKalendar8, coverKalendar8Data],
  },
  {
    id: 'kalendar-9',
    title: 'Сунтаар улууһун бэлиэ күннэрин кэрдиис кэмэ. 2015',
    authors: 'Составители: Яковлев А.Е., Чирикова Л.В.',
    authorshipType: 'compiler',
    year: 2014,
    seriesId: 'kalendar-series',
    cover: coverKalendar9,
    images: [coverKalendar9, coverKalendar9Data],
  },
  {
    id: 'kalendar-10',
    title: 'Сунтаар улууһун бэлиэ күннэрин кэрдиис кэмэ. 2016',
    authors: 'Составители: Яковлев А.Е., Чирикова Л.В.',
    authorshipType: 'compiler',
    year: 2015,
    seriesId: 'kalendar-series',
    cover: coverKalendar10,
    images: [coverKalendar10, coverKalendar10Data],
  },
  {
    id: 'kalendar-11',
    title: 'Сунтаар улууһун бэлиэ күннэрин кэрдиис кэмэ. 2017',
    authors: 'Составители: Яковлев А.Е., Чирикова Л.В.',
    authorshipType: 'compiler',
    year: 2016,
    seriesId: 'kalendar-series',
    cover: coverKalendar11,
    images: [coverKalendar11, coverKalendar11Data],
  },
  {
    id: 'kalendar-12',
    title: 'Сунтаар улууһун бэлиэ күннэрин кэрдиис кэмэ. 2018',
    authors: 'Составители: Яковлев А.Е., Чирикова Л.В.',
    authorshipType: 'compiler',
    year: 2017,
    seriesId: 'kalendar-series',
    cover: coverKalendar12,
    images: [coverKalendar12, coverKalendar12Data],
  },
  {
    id: 'kalendar-13',
    title: 'Сунтаар улууһун бэлиэ күннэрин кэрдиис кэмэ. 2019',
    authors: 'Составители: Яковлев А.Е., Чирикова Л.В.',
    authorshipType: 'compiler',
    year: 2018,
    seriesId: 'kalendar-series',
    cover: coverKalendar13,
    images: [coverKalendar13, coverKalendar13Data],
  },
  {
    id: 'kalendar-14',
    title: 'Сунтаар улууһун бэлиэ күннэрин кэрдиис кэмэ. 2020',
    authors: 'Составители: Яковлев А.Е., Чирикова Л.В.',
    authorshipType: 'compiler',
    year: 2019,
    seriesId: 'kalendar-series',
    cover: coverKalendar14,
    images: [coverKalendar14, coverKalendar14Data],
  },
  {
    id: 'kalendar-15',
    title: 'Сунтаар улууһун бэлиэ күннэрин кэрдиис кэмэ. 2021',
    authors: 'Составители: Яковлев А.Е., Чирикова Л.В.',
    authorshipType: 'compiler',
    year: 2020,
    seriesId: 'kalendar-series',
    cover: coverKalendar15,
    images: [coverKalendar15, coverKalendar15Data],
  },
  {
    id: 'kalendar-16',
    title: 'Сунтаар улууһун бэлиэ күннэрин кэрдиис кэмэ. 2022',
    authors: 'Составители: Яковлев А.Е., Чирикова Л.В.',
    authorshipType: 'compiler',
    year: 2022,
    seriesId: 'kalendar-series',
    cover: coverKalendar16,
    images: [coverKalendar16, coverKalendar16Data],
  },
  {
    id: 'kalendar-17',
    title: 'Сунтаар улууһун бэлиэ күннэрин кэрдиис кэмэ. 2023',
    authors: 'Составители: Яковлев А.Е., Чирикова Л.В.',
    authorshipType: 'compiler',
    year: 2022,
    seriesId: 'kalendar-series',
    cover: coverKalendar17,
    images: [coverKalendar17, coverKalendar17Data],
  },
  {
    id: 'pervaya-ulusnaya-shkola',
    title:
      'Первая улусная школа Якутии: документы, фотографии, воспоминания о Сунтарской средней школе № 1 имени А.П. Павлова (1862–2012)',
    authors:
      'Составители: А.С. Матвеев, Р.А. Данилова, Л.И. Игнатьева, Л.И. Павлова, М.С. Семенова, А.Е. Яковлев, И.К. Кузьмина, И.И. Сивцева. Главный редактор З.И. Игнатьева',
    authorshipType: 'compiler',
    seriesId: 'pervaya-shkola-series',
    year: 2012,
    place: 'Якутск',
    publisher: 'Компания «Дани Алмас»',
    pages: 15,
    udk: '373(571.56)(091)',
    bbk: '74.04(2Рос.Яку)',
    cover: coverPervayaUlusnayaShkola,
    images: [coverPervayaUlusnayaShkola, coverPervayaUlusnayaShkolaData],
  },
  {
    id: 'pervaya-ulusnaya-shkola-2',
    title: 'Первая улусная школа Якутии. Т. 2 (2012–2022)',
    authors:
      'Выпускающие редакторы: Р.А. Данилова, И.Н. Сивцева. Составители: Р.А. Данилова, И.Н. Сивцева, А.А. Прокопьева, Л.В. Васильева',
    authorshipType: 'compiler',
    seriesId: 'pervaya-shkola-series',
    year: 2022,
    place: 'Якутск',
    publisher: 'Смик-Мастер.Полиграфия',
    pages: 392,
    udk: '373.54(571.56-37)(091)(082)',
    bbk: '74.03(2Рос.Яку-5)я43',
    description:
      'Продолжение 1-й части книги, изданной в 2012 г. к 150-летию школы. Освещает деятельность школы за последние десять лет, воспоминания учителей, работников и выпускников разных лет.',
    cover: coverPervayaShkola2,
    images: [coverPervayaShkola2, coverPervayaShkola2Data],
  },
  {
    id: 'suntarskaya-narodnaya-shkola',
    title: 'Сунтарская народная школа (1862–1868 гг.)',
    authors: 'Сост. А.Е. Яковлев',
    authorshipType: 'compiler',
    publisher: 'Сунтарский улусный архив',
    cover: coverSuntarskayaNarodnayaShkola,
    images: [coverSuntarskayaNarodnayaShkola, coverSuntarskayaNarodnayaShkolaData],
  },
  {
    id: 'putevoditel',
    title: 'Путеводитель по Сунтарскому улусу',
    authors: 'Попова А.Ф., Иванова Т.Н., Антонова А.В., Яковлев А.Е., Афанасьев А.Н.',
    authorshipType: 'compiler',
    year: 2006,
    place: 'Сунтар',
    cover: coverPutevoditel,
    images: [coverPutevoditel, coverPutevoditelData],
  },
  {
    id: 'ulitsa-na-kotoroy',
    title: 'Улица, на которой я живу. Улицы и переулки села Сунтар',
    authors: 'составитель А.Е. Яковлев',
    authorshipType: 'compiler',
    year: 2022,
    place: 'Якутск',
    publisher: '«Чопчу»',
    pages: 160,
    udk: '908(571.56-22)',
    bbk: '26.89(2Рос.Яку-2) У48',
    cover: coverUlitsaNaKotoroy,
    images: [coverUlitsaNaKotoroy, coverUlitsaNaKotoroyData],
  },
  {
    id: 'napishi-imya-moe-bilyuchan',
    title:
      '«Напиши имя моё…» (Метрические книги Билючанской Николаевской церкви и списки жителей Вилючанского и Нахаринского наслегов Сунтарского улуса)',
    authors: 'А.Е. Яковлев, А.А. Моякунова, С.К. Григорьев',
    authorshipType: 'compiler',
    year: 2017,
    place: 'Якутск',
    publisher: '«Чопчу»',
    pages: 496,
    udk: '930.25:908(571.56-22) (093.2)',
    bbk: '63.3(2Рос.Яку-2)5я43 Н27',
    cover: coverNapishiImyaMoeBilyuchan,
    images: [coverNapishiImyaMoeBilyuchan, coverNapishiImyaMoeBilyuchanData],
  },
  {
    id: 'vo-imya-zhizni',
    title: 'Во имя жизни. Сунтарский район в годы Великой Отечественной войны 1941–1945 гг.',
    authors: 'Поисковая экспедиция «Наследники Победы»',
    authorshipType: 'compiler',
    year: 2015,
    place: 'Якутск',
    publisher: 'Компания «Дани-Алмас»',
    pages: 496,
    udk: '94(571.56-37)«1941/1945»(082)',
    bbk: '63.3(2Рос.Яку-5)622.78я43',
    cover: coverVoImyaZhizni,
    images: [coverVoImyaZhizni, coverVoImyaZhizniData],
  },
  {
    id: 'katehizis',
    title: 'Сокращённый Катихизис',
    authors: 'Н.И. Данилова, Е.Р. Николаев, П.П. Петров; отв. ред. Н.Н. Ефремов',
    authorshipType: 'idea',
    year: 2024,
    place: 'Дьокуускай',
    publisher: 'Чопчу',
    pages: 96,
    description: 'Идея и инициатива переиздания принадлежат А.Е. Яковлеву.',
    udk: '268( = 512.157)',
    bbk: '86.372-4я7 С59',
    cover: coverKatehizis,
    images: [coverKatehizis, coverKatehizisData],
  },
  {
    id: 'suntarsky-ulus-istoriya',
    title: 'Сунтарский улус: история, экономика, культура, фольклор',
    authors: 'Гл. ред. Е.Г. Егоров. Составители: П.П. Петров, Е.Г. Егоров, А.П. Герасимов',
    authorshipType: 'articles-in-books',
    year: 2006,
    place: 'Якутск',
    publisher: 'Бичик',
    description:
      'В сборник вошло 5 статей А.Е. Яковлева: «Из истории административно-территориального деления улуса», «Руководители Сунтарского и Хочинского улусов (до 1917 г.)», «Сунтарский [наслег]», «Сунтарский и Хочинский улусы на рубеже ХIХ–ХХ веков», «Тенкинский [наслег]».',
    udk: '908(571.56-37)',
    bbk: '26.89(2Рос.Яку-5) С 89',
    cover: coverSuntarskyUlusIstoriya,
    images: [coverSuntarskyUlusIstoriya, coverSuntarskyUlusIstoriyaData],
  },
  {
    id: 'stati-raznyh-let',
    title: 'Статьи в сборниках разных лет',
    authors: 'А.Е. Яковлев',
    authorshipType: 'articles-in-books',
    description:
      '«Куокуну былыргыта» (Куокуну – мин дойдум, 2006); «Леонид Попов төрүттэрин туhунан кылгастык» (2006); «Никита Афанасьевич Самсонов – учууталлар династияларын төрүттээччи» (2003); «Сымалаах түбэтэ үйэттэн үйэҕэ» (2007); «Халаачыкаптар» (2006).',
    cover: null,
  },
  {
    id: 'naslegi-1',
    title: 'Аллыҥа нэhилиэгэ',
    authors: 'Хомуйан бэлэмнээтэ Е.Д. Коротова',
    authorshipType: 'consultant',
    year: 2006,
    place: 'Сунтаар',
    publisher: 'Улуус типографията',
    udk: '908 (571.56)',
    bbk: '26.89 (2Рос.Яку) А 50',
    pages: 28,
    pagesNote: '28 с. [4] ил.',
    seriesId: 'naslegi-series',
    cover: coverNaslegi1,
    images: [coverNaslegi1, coverNaslegi1Data],
  },
  {
    id: 'naslegi-2',
    title: 'Арыылаах нэhилиэгэ',
    authors: 'Хомуйан бэлэмнээтэ А.А. Павлова',
    authorshipType: 'consultant',
    year: 2006,
    place: 'Сунтаар',
    publisher: 'Улуус типографията',
    udk: '908 (571.56)',
    bbk: '26.89 (2Рос.Яку) А 89',
    pages: 28,
    pagesNote: '28 с. [4] ил.',
    seriesId: 'naslegi-series',
    cover: coverNaslegi2,
    images: [coverNaslegi2, coverNaslegi2Data],
  },
  {
    id: 'naslegi-3',
    title: 'Бордоҥ нэhилиэгэ',
    authors: 'Хомуйан бэлэмнээтэ Е.Д. Коротова',
    authorshipType: 'consultant',
    year: 2006,
    place: 'Сунтаар',
    publisher: 'Улуус типографията',
    udk: '908 (571.56)',
    bbk: '26.89 (2Рос.Яку) Б 82',
    pages: 28,
    pagesNote: '28 с. [4] ил.',
    seriesId: 'naslegi-series',
    cover: coverNaslegi3,
    images: [coverNaslegi3, coverNaslegi3Data],
  },
  {
    id: 'naslegi-4',
    title: 'Бүлүүчээн нэhилиэгэ',
    authors: 'Хомуйан бэлэмнээтэ Л.П. Григорьева',
    authorshipType: 'consultant',
    year: 2006,
    place: 'Сунтаар',
    publisher: 'Улуус типографията',
    udk: '908 (571.56)',
    bbk: '26.89 (2Рос.Яку) Б 94',
    pages: 32,
    pagesNote: '32 с. [8] ил.',
    seriesId: 'naslegi-series',
    cover: coverNaslegi4,
    images: [coverNaslegi4, coverNaslegi4Data],
  },
  {
    id: 'naslegi-5',
    title: 'Дьаархан нэhилиэгэ',
    authors: 'Сунтаар кииннэммит библиотечнай ситимэ',
    authorshipType: 'consultant',
    year: 2006,
    place: 'Сунтаар',
    publisher: 'Улуус типографията',
    pages: 28,
    pagesNote: '28 с. [8] ил.',
    seriesId: 'naslegi-series',
    cover: null,
  },
  {
    id: 'naslegi-6',
    title: 'Илимнир нэhилиэгэ',
    authors: 'Хомуйан бэлэмнээтэ А.Н. Шадринова',
    authorshipType: 'consultant',
    year: 2006,
    place: 'Сунтаар',
    publisher: 'Улуус типографията',
    udk: '908 (571.56)',
    bbk: '26.89 (2Рос.Яку) И 43',
    pages: 28,
    pagesNote: '28 с. [4] ил.',
    seriesId: 'naslegi-series',
    cover: coverNaslegi6,
    images: [coverNaslegi6, coverNaslegi6Data],
  },
  {
    id: 'naslegi-7',
    title: 'Кириэстээх нэhилиэгэ',
    authors: 'Хомуйан бэлэмнээтэ Л.А. Данилова',
    authorshipType: 'consultant',
    year: 2006,
    place: 'Сунтаар',
    publisher: 'Улуус типографията',
    udk: '908 (571.56)',
    bbk: '26.89 (2Рос.Яку) К 43',
    pages: 36,
    pagesNote: '36 с. [4] ил.',
    seriesId: 'naslegi-series',
    cover: coverNaslegi7,
    images: [coverNaslegi7, coverNaslegi7Data],
  },
  {
    id: 'naslegi-8',
    title: 'Куокуну нэhилиэгэ',
    authors: 'Хомуйан бэлэмнээтэ Е.П. Данилова',
    authorshipType: 'consultant',
    year: 2006,
    place: 'Сунтаар',
    publisher: 'Улуус типографията',
    udk: '908 (571.56)',
    bbk: '26.89 (2Рос.Яку) К 91',
    pages: 24,
    pagesNote: '24 с. [4] ил.',
    seriesId: 'naslegi-series',
    cover: coverNaslegi8,
    images: [coverNaslegi8, coverNaslegi8Data],
  },
  {
    id: 'naslegi-9',
    title: 'Кутана нэhилиэгэ',
    authors: 'Хомуйан бэлэмнээтэ В.В. Алексеева',
    authorshipType: 'consultant',
    year: 2006,
    place: 'Сунтаар',
    publisher: 'Улуус типографията',
    udk: '908 (571.56)',
    bbk: '26.89 (2Рос.Яку) К 95',
    pages: 44,
    pagesNote: '44 с. [4] ил.',
    seriesId: 'naslegi-series',
    cover: coverNaslegi9,
    images: [coverNaslegi9, coverNaslegi9Data],
  },
  {
    id: 'naslegi-10',
    title: 'Күндэйэ нэhилиэгэ',
    authors: 'Хомуйан бэлэмнээтэ В.В. Евсеева',
    authorshipType: 'consultant',
    year: 2006,
    place: 'Сунтаар',
    publisher: 'Улуус типографията',
    udk: '908 (571.56)',
    bbk: '26.89 (2Рос.Яку) К 91',
    pages: 36,
    pagesNote: '36 с. [4] ил.',
    seriesId: 'naslegi-series',
    cover: coverNaslegi10,
    images: [coverNaslegi10, coverNaslegi10Data],
  },
  {
    id: 'naslegi-11',
    title: 'Күүкэй нэhилиэгэ',
    authors: 'Хомуйан бэлэмнээтэ Нь.П. Львова',
    authorshipType: 'consultant',
    year: 2006,
    place: 'Сунтаар',
    publisher: 'Улуус типографията',
    udk: '908 (571.56)',
    bbk: '26.89 (2Рос.Яку) К 96',
    pages: 32,
    pagesNote: '32 с. [4] ил.',
    seriesId: 'naslegi-series',
    cover: coverNaslegi11,
    images: [coverNaslegi11, coverNaslegi11Data],
  },
  {
    id: 'naslegi-12',
    title: 'Кэмпэндээйи нэhилиэгэ',
    authors: 'Хомуйан бэлэмнээтэ Н.Т. Саввинова',
    authorshipType: 'consultant',
    year: 2006,
    place: 'Сунтаар',
    publisher: 'Улуус типографията',
    udk: '908 (571.56)',
    bbk: '26.89 (2Рос.Яку) К 98',
    pages: 24,
    pagesNote: '24 с. [4] ил.',
    seriesId: 'naslegi-series',
    cover: coverNaslegi12,
    images: [coverNaslegi12, coverNaslegi12Data],
  },
  {
    id: 'naslegi-13',
    title: 'Маар-Күөл нэhилиэгэ',
    authors: 'Хомуйан бэлэмнээтэ З.В. Харитонова',
    authorshipType: 'consultant',
    year: 2006,
    place: 'Сунтаар',
    publisher: 'Улуус типографията',
    udk: '908 (571.56)',
    bbk: '26.89 (2Рос.Яку) М 12',
    pages: 36,
    pagesNote: '36 с. [4] ил.',
    seriesId: 'naslegi-series',
    cover: coverNaslegi13,
    images: [coverNaslegi13, coverNaslegi13Data],
  },
  {
    id: 'naslegi-14',
    title: 'Наахара нэhилиэгэ',
    authors: 'Хомуйан бэлэмнээтэ З.Я. Иванова',
    authorshipType: 'consultant',
    year: 2006,
    place: 'Сунтаар',
    publisher: 'Улуус типографията',
    udk: '908 (571.56)',
    bbk: '26.89 (2Рос.Яку) Н 12',
    pages: 24,
    pagesNote: '24 с. [4] ил.',
    seriesId: 'naslegi-series',
    cover: coverNaslegi14,
    images: [coverNaslegi14, coverNaslegi14Data],
  },
  {
    id: 'naslegi-15',
    title: 'Сиэйэ нэhилиэгэ',
    authors: 'Хомуйан бэлэмнээтэ Э.К. Терешкина',
    authorshipType: 'consultant',
    year: 2006,
    place: 'Сунтаар',
    publisher: 'Улуус типографията',
    udk: '908 (571.56)',
    bbk: '26.89 (2Рос.Яку) С 41',
    pages: 40,
    pagesNote: '40 с. [4] ил.',
    seriesId: 'naslegi-series',
    cover: coverNaslegi15,
    images: [coverNaslegi15, coverNaslegi15Data],
  },
  {
    id: 'naslegi-16',
    title: 'Сунтаар нэhилиэгэ',
    authors: 'Хомуйан бэлэмнээтэ Е.Р. Николаев',
    authorshipType: 'consultant',
    year: 2006,
    place: 'Сунтаар',
    publisher: 'Улуус типографията',
    udk: '908 (571.56)',
    bbk: '26.89 (2Рос.Яку) С 89',
    pages: 92,
    pagesNote: '92 с. [12] ил.',
    seriesId: 'naslegi-series',
    cover: coverNaslegi16,
    images: [coverNaslegi16, coverNaslegi16Data],
  },
  {
    id: 'naslegi-17',
    title: 'Тойбохой нэhилиэгэ',
    authors: 'Хомуйан бэлэмнээтэ А.К. Николаева',
    authorshipType: 'consultant',
    year: 2006,
    place: 'Сунтаар',
    publisher: 'Улуус типографията',
    udk: '908 (571.56)',
    bbk: '26.89 (2Рос.Яку) Т 50',
    pages: 60,
    pagesNote: '60 с. [4] ил.',
    seriesId: 'naslegi-series',
    cover: coverNaslegi17,
    images: [coverNaslegi17, coverNaslegi17Data],
  },
  {
    id: 'naslegi-18',
    title: 'Толоон нэhилиэгэ',
    authors: 'Хомуйан бэлэмнээтэ А.Е. Самойлов',
    authorshipType: 'consultant',
    year: 2006,
    place: 'Сунтаар',
    publisher: 'Улуус типографията',
    udk: '908 (571.56)',
    bbk: '26.89 (2Рос.Яку) Т 52',
    pages: 32,
    pagesNote: '32 с. [4] ил.',
    seriesId: 'naslegi-series',
    cover: coverNaslegi18,
    images: [coverNaslegi18, coverNaslegi18Data],
  },
  {
    id: 'naslegi-19',
    title: 'Туойдаах нэhилиэгэ',
    authors: 'Хомуйан бэлэмнээтэ И.Н. Лукина',
    authorshipType: 'consultant',
    year: 2006,
    place: 'Сунтаар',
    publisher: 'Улуус типографията',
    udk: '908 (571.56)',
    bbk: '26.89 (2Рос.Яку) Т 84',
    pages: 20,
    pagesNote: '20 с. [4] ил.',
    seriesId: 'naslegi-series',
    cover: coverNaslegi19,
    images: [coverNaslegi19, coverNaslegi19Data],
  },
  {
    id: 'naslegi-20',
    title: 'Түбэй нэhилиэгэ',
    authors: 'Сунтаар кииннэммит библиотечнай ситимэ; эппиэттиир редактор А.Н. Шадринова',
    authorshipType: 'consultant',
    year: 2005,
    place: 'Сунтаар',
    publisher: 'Улуус типографията',
    udk: '908 (571.56)',
    bbk: '26.89 (2Рос.Яку) Т 81',
    pages: 32,
    pagesNote: '32 с. [4] ил.',
    seriesId: 'naslegi-series',
    cover: coverNaslegi20,
    images: [coverNaslegi20, coverNaslegi20Data],
  },
  {
    id: 'naslegi-21',
    title: 'Түбэй-Дьаархан нэhилиэгэ',
    authors: 'Хомуйан бэлэмнээтэ Л.Н. Афанасьева',
    authorshipType: 'consultant',
    year: 2006,
    place: 'Сунтаар',
    publisher: 'Улуус типографията',
    udk: '908 (571.56)',
    bbk: '26.89 (2Рос.Яку) Т 81',
    pages: 32,
    pagesNote: '32 с. [4] ил.',
    seriesId: 'naslegi-series',
    cover: coverNaslegi21,
    images: [coverNaslegi21, coverNaslegi21Data],
  },
  {
    id: 'naslegi-22',
    title: 'Тэҥкэ нэhилиэгэ',
    authors: 'Хомуйан бэлэмнээтэ З.Н. Индеева',
    authorshipType: 'consultant',
    year: 2006,
    place: 'Сунтаар',
    publisher: 'Улуус типографията',
    udk: '908 (571.56)',
    bbk: '26.89 (2Рос.Яку) Т 96',
    pages: 24,
    pagesNote: '24 с. [8] ил.',
    seriesId: 'naslegi-series',
    cover: coverNaslegi22,
    images: [coverNaslegi22, coverNaslegi22Data],
  },
  {
    id: 'naslegi-23',
    title: 'Устье нэhилиэгэ',
    authors: 'Хомуйан бэлэмнээтэ П.В. Яковлева',
    authorshipType: 'consultant',
    year: 2006,
    place: 'Сунтаар',
    publisher: 'Улуус типографията',
    udk: '908 (571.56)',
    bbk: '26.89 (2Рос.Яку) У 83',
    pages: 16,
    pagesNote: '16 с. [4] ил.',
    seriesId: 'naslegi-series',
    cover: coverNaslegi23,
    images: [coverNaslegi23, coverNaslegi23Data],
  },
  {
    id: 'naslegi-24',
    title: 'Хадан нэhилиэгэ',
    authors: 'Хомуйан бэлэмнээтэ Р.А. Кириллина',
    authorshipType: 'consultant',
    year: 2006,
    place: 'Сунтаар',
    publisher: 'Улуус типографията',
    udk: '908 (571.56)',
    bbk: '26.89 (2Рос.Яку) Х 14',
    pages: 32,
    pagesNote: '32 с. [8] ил.',
    seriesId: 'naslegi-series',
    cover: coverNaslegi24,
    images: [coverNaslegi24, coverNaslegi24Data],
  },
  {
    id: 'naslegi-25',
    title: 'Хоро нэhилиэгэ',
    authors: 'Хомуйан бэлэмнээтэ Л.В. Иванова',
    authorshipType: 'consultant',
    year: 2006,
    place: 'Сунтаар',
    publisher: 'Улуус типографията',
    udk: '908 (571.56)',
    bbk: '26.89 (2Рос.Яку) Х 80',
    pages: 24,
    pagesNote: '24 с. [4] ил.',
    seriesId: 'naslegi-series',
    cover: coverNaslegi25,
    images: [coverNaslegi25, coverNaslegi25Data],
  },
  {
    id: 'naslegi-26',
    title: 'Элгээйи нэhилиэгэ',
    authors: 'Хомуйан бэлэмнээтилэр Е.А. Яковлева, Т.А. Семенова, А.Е. Потапова',
    authorshipType: 'consultant',
    year: 2006,
    place: 'Сунтаар',
    publisher: 'Улуус типографията',
    udk: '908 (571.56)',
    bbk: '26.89 (2Рос.Яку) Э 45',
    pages: 56,
    pagesNote: '56 с. [4] ил.',
    seriesId: 'naslegi-series',
    cover: coverNaslegi26,
    images: [coverNaslegi26, coverNaslegi26Data],
  },
  {
    id: 'gazeta-1',
    title: '2002 сылга Сунтаар улууһун бэлиэ күннэрэ',
    authors: 'Алексеева Н.Н., Чирикова Л.В., Яковлев А.Е.',
    authorshipType: 'articles-in-newspapers',
    description: 'Сунтаар сонуннара. – 2002. – Тохсунньу 10 к. – С. 3.',
    cover: null,
  },
  {
    id: 'gazeta-2',
    title: 'А.А. Иванов – Күндэ 107 сылын көрүстүбүт',
    authors: 'А.Е. Яковлев',
    authorshipType: 'articles-in-newspapers',
    description: 'Сунтаар сонуннара. – 2003. – Олунньу 27 к. – С. 2.',
    cover: null,
  },
  {
    id: 'gazeta-3',
    title: 'Альберт Бүлүүйүскэй олоҕун чахчылара',
    authors: 'А.Е. Яковлев',
    authorshipType: 'articles-in-newspapers',
    description: 'Сунтаар сонуннара. – 2003. – Атырдьах ыйын 9 к. – С. 3.',
    cover: null,
  },
  {
    id: 'gazeta-4',
    title: 'Былыргы бэчээттэр',
    authors: 'А.Е. Яковлев',
    authorshipType: 'articles-in-newspapers',
    description: 'Сунтаар сонуннара. – 2003. – Ыам ыйын 20 к. – С. 3.',
    cover: null,
  },
  {
    id: 'gazeta-5',
    title: 'Интэриэhинэй дөкүмүөн',
    authors: 'А.Е. Яковлев',
    authorshipType: 'articles-in-newspapers',
    description: 'Сунтаар сонуннара. – 2003. – Ахсынньы 2 к. – С. 6.',
    cover: null,
  },
  {
    id: 'gazeta-6',
    title: 'Кэмпэндээйи',
    authors: 'А.Е. Яковлев',
    authorshipType: 'articles-in-newspapers',
    description: 'Сунтаар сонуттара. – 2002. – Атырдьах ыйын 8 к.',
    cover: null,
  },
];

export function booksByCategory() {
  const map = new Map(AUTHORSHIP_TYPES.map((t) => [t.id, []]));
  for (const book of BOOKS) {
    if (!map.has(book.authorshipType)) map.set(book.authorshipType, []);
    map.get(book.authorshipType).push(book);
  }
  return map;
}
