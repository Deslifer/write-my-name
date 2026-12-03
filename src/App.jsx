import { useState } from 'react';
import { Link } from './router.jsx';
import Header from './Header.jsx';
import Footer from './Footer.jsx';
import heroBg from './assets/images/home/hero-bg.jpg';
import portrait from './assets/images/home/portrait.png';
import avatar1 from './assets/images/home/avatar1.jpg';
import avatar2 from './assets/images/home/avatar2.jpg';
import avatar3 from './assets/images/home/avatar3.jpg';
import avatar4 from './assets/images/home/avatar4.jpg';
import avatar5 from './assets/images/home/avatar5.jpg';
import avatar6 from './assets/images/home/avatar6.jpg';
import book1 from './assets/images/home/book1.jpg';
import book2 from './assets/images/home/book2.jpg';
import book3 from './assets/images/home/book3.jpg';
import book4 from './assets/images/home/book4.jpg';
import book5 from './assets/images/home/book5.jpg';
import gallery1 from './assets/images/home/gallery1.jpg';
import gallery2 from './assets/images/home/gallery2.jpg';
import gallery3 from './assets/images/home/gallery3.jpg';
import gallery4 from './assets/images/home/gallery4.jpg';
import naslegiMap from './assets/images/atlas/naslegi-map.png';
import shareBg from './assets/images/home/share-memories-bg.jpg';
import { ArrowRight24Icon } from './assets/icons/ArrowRight24Icon.jsx';
import { ArrowLeft24Icon } from './assets/icons/ArrowLeft24Icon.jsx';
import { Paper32Icon } from './assets/icons/Paper32Icon.jsx';
import { Flag32Icon } from './assets/icons/Flag32Icon.jsx';
import { Box32Icon } from './assets/icons/Box32Icon.jsx';
import { People32Icon } from './assets/icons/People32Icon.jsx';
import { Rhombuses32Icon } from './assets/icons/Rhombuses32Icon.jsx';

const SHARE_MEMORIES_EMAIL = 'alemingstar@gmail.com';

const QUOTES = [
  {
    text: '«Дьон-сэргэ туһугар олоххутун анаан туран үлэлээбит үлэҕит уонна дьоҥҥо оҥорбут үтүөлэргит олоҥхо дойдута Сунтаарым олохтоохторун өйдөрүгэр-санааларыгар үйэ-саас тухары үтүө өйдөбул буолан хаалыахтара»',
    name: 'Акимов Александр Константинович',
    role: 'Профессор, экономическай билим доктора',
    avatar: avatar1,
  },
  {
    text: '«Архыып докумуоннарын чинчийэн суруйбут, дакаастаабыт үлэтин түмүгэр, билигин Сунтаар улууһун дьоно-сэргэтэ төрүттэммит сылларын, күннэрин өрө көтөҕүллэн туран үөрүүлээхтик бырааһынньыктыыллар. Кини кэннигэр хаалларбыт сырдык кэриэһэ — күн сирин көрдөрбүт кинигэлэрэ, айымньылаах нэһилиэстибэтэ»',
    name: 'Петров Пантелеймон Пантелеймонович',
    role: 'Историческай наука кандидата, ИГИиПМНС билим аҕа үлэһитэ',
    avatar: avatar2,
  },
  {
    text: '«Аркадий Егорович архыып алыбар ылларан, өбүгэ ситимэ быстыбатын диэн, инники кэскилбит силистээх-мутуктаах баараҕай мастыы силигилии үүнэрин туһугар үлэлээн-хамсаан ааста.. Аркадий олус элбэх эбээһинэстээҕэ, киһиэхэ бары туһалааҕа... Аймахтара, доҕотторо, биир дойдулаахтара, архыыптар, учуонайдар, сурук-бичик эйгэтин дьоно - улаханнык суохтуур киһилэрэ...»',
    name: 'Светлана Григорьевна Таайко',
    role: 'Кинигэ таһаарааччы, киносценарист, филолог',
    avatar: avatar3,
  },
  {
    text: '«Аркадий Егорович Яковлев прожил короткую, но яркую жизнь. Успел сделать очень многое и навечно вписал своё имя в историю родного Сунтарского улуса, как один из самых ярких и талантливых его летописцев»',
    name: 'Боякова Сардана Ильинична ',
    role: 'Доктор исторических наук, заслуженный деятель науки РС (Я), академик АН РС (Я), директор ИГИиПМНС СО РАН ФИЦ ЯНЦ СО РАН в 2023–2026 гг.',
    avatar: avatar4,
  },

  {
    text: '«Аркадий Егорович Яковлев олорбут олоҕо, үлэтэ-хамнаһа миэхэ билим эйгэтигэр биир бастыҥ, чаҕылхай холобур буолар. Кини улахан буукубаттан суруллар ДЬИҤНЭЭХ УЧУОНАЙ этэ. Кэнэҕэһин кини үлэлэрэ билим хараҕынан ырытыллыахтара уонна киэҥ эйгэҕэ тахсыахтара диэн бүк эрэнэбин»',
    name: 'Николаев Егор Револьевич ',
    role: 'Тыл билимин хандьыдаата, СӨ үөрэҕириитин туйгуна, РФ суруналыыстарын сойууһун чилиэнэ, ИГИиПМНС саха тылын салаатын үлэһитэ',
    avatar: avatar5,
  },
  {
    text: '«Яковлев Аркадий Егорович ис сүрэҕиттэн кыһаллан туран төрөөбүт дойдутун историятын дьаныһан үөрэппит-чинчийбит үлэлэрин, таһаартарбыт кинигэлэрин, хаалларбыт кылаатын үйэтитэргэ кэлэр көлүөнэлэрбитигэр ахта-саныы, сырдата туруохпут»',
    name: 'Григорьев Анатолий Васильевич',
    role: 'Сунтаар улууһун Баһылыга',
    avatar: avatar6,
  },
];

const RESEARCH_CARDS = [
  {
    icon: <Paper32Icon />,
    title: 'Наследие краеведа',
    text: 'Статьи, летописи, исследования об истории района, его учреждениях и выдающихся земляках',
    to: '/legacy',
  },
  {
    icon: <Flag32Icon />,
    title: 'Географ-историк',
    text: 'Карты, атласы, административное устройство, трансформация границ и истории наслегов Сунтарского улуса',
    to: '/geographer-historian',
  },
  {
    icon: <Box32Icon />,
    title: 'Исследователь-демограф',
    text: 'Статистические таблицы, статьи о демографии, архивные справки о населении и национальных группах',
    to: '/demographer',
  },
];

const CIVIC_CARDS = [
  {
    icon: <People32Icon />,
    title: 'Выстраивая команды',
    text: 'Совместные краеведческие проекты Яковлева Аркадия Егоровича с разными творческими группами',
    to: '/building-teams',
  },
  {
    icon: <Rhombuses32Icon />,
    title: 'Символы Сунтара',
    text: 'Флаг, учреждение дня Сунтарского улуса и руководители района',
    to: '/municipal-symbols',
  },
];

const BOOKS = [
  { cover: book1, authors: 'Яковлев А.Е.', title: 'Напиши имя моё…', year: '2019' },
  {
    cover: book2,
    authors: 'Яковлев А.Е., Кузьмина Н.К.',
    title: 'Сунтар от века к веку',
    year: '2014',
  },
  {
    cover: book3,
    authors: 'Администрация МР «Сунтарский улус»',
    title: 'Сунтар в ракурсе Времени',
    year: '2014',
  },
  {
    cover: book4,
    authors: 'Кузьмина Н.К., Чирикова Л.В.',
    title: 'Михаил Николаевич Тимофеев-Терешкин',
    year: '2008',
  },
  { cover: book5, authors: 'Яковлев А.Е.', title: 'Улица, на которой я живу', year: '2022' },
];

function Hero() {
  return (
    <section className="hero" style={{ '--hero-bg-image': `url(${heroBg})` }}>
      <div className="hero__bg" style={{ backgroundImage: `url(${heroBg})` }} />
      <div className="hero__gradient" />
      <div className="hero__inner">
        <div className="hero__text">
          <span className="hero__years">1976–2024</span>
          <h1 className="hero__title">Напишите имя мое… </h1>
          <p className="hero__desc">
            Сайт памяти Аркадия Егоровича Яковлева — историка, географа, педагога, архивиста,
            краеведа и патриота
          </p>
        </div>
        <div className="hero__photo-slot">
          <img src={portrait} alt="Аркадий Егорович Яковлев" className="hero__portrait" />
        </div>
      </div>
    </section>
  );
}

function QuoteBanner() {
  return (
    <section className="quote-banner">
      <div className="quote-banner__quote">
        <p className="quote-banner__text">…я стал строчкой книги в твоих руках...</p>
        <span className="quote-banner__author">— М. Волошин</span>
      </div>
    </section>
  );
}

const PAGE_SIZE = 3;

function Testimonials() {
  const [active, setActive] = useState(0);

  // Разбиваем QUOTES на страницы по 3 — так, если карточек станет 4, 7,
  // 12... не важно сколько, они всегда лягут по 3 в ряд, а лишние уйдут
  // на следующую страницу вместо того чтобы просто перенестись на новую
  // строку той же сетки.
  const pages = [];
  for (let i = 0; i < QUOTES.length; i += PAGE_SIZE) {
    pages.push(QUOTES.slice(i, i + PAGE_SIZE));
  }

  const isFirst = active === 0;
  const isLast = active === pages.length - 1;

  return (
    <section className="testimonials">
      <div className="testimonials__head">
        <div>
          <h2 className="section-title">О жизненном пути и наследии А. Е. Яковлева</h2>
        </div>
        {pages.length > 1 && (
          <div className="testimonials__arrows">
            <button
              className="round-btn"
              aria-label="Предыдущие цитаты"
              disabled={isFirst}
              onClick={() => setActive((a) => Math.max(a - 1, 0))}>
              <ArrowLeft24Icon />
            </button>
            <button
              className="round-btn"
              aria-label="Следующие цитаты"
              disabled={isLast}
              onClick={() => setActive((a) => Math.min(a + 1, pages.length - 1))}>
              <ArrowRight24Icon />
            </button>
          </div>
        )}
      </div>

      <div className="testimonials__grid" key={active}>
        {pages[active].map((q) => (
          <article className="quote-card" key={q.name}>
            <p className="quote-card__text">{q.text}</p>
            <div className="quote-card__person">
              <img src={q.avatar} alt={q.name} className="quote-card__avatar" />
              <div>
                <p className="quote-card__name">{q.name}</p>
                <p className="quote-card__role">{q.role}</p>
              </div>
            </div>
          </article>
        ))}
      </div>

      {pages.length > 1 && (
        <div className="testimonials__dots">
          {pages.map((_, i) => (
            <button
              key={i}
              className={`dot ${i === active ? 'dot--active' : ''}`}
              aria-label={`Страница цитат ${i + 1}`}
              aria-current={i === active}
              onClick={() => setActive(i)}
            />
          ))}
        </div>
      )}
    </section>
  );
}

function HeritageGroup({ title, subtitle, cards }) {
  return (
    <div className="heritage__group">
      <div className="heritage__head">
        <h2 className="section-title">{title}</h2>
        <p className="section-subtitle">{subtitle}</p>
      </div>
      <div className="heritage__grid">
        {cards.map((card) => (
          <Link to={card.to} className="heritage-card" key={card.title}>
            <div className="heritage-card__icon">{card.icon}</div>
            <div className="heritage-card__body">
              <h3 className="heritage-card__title">{card.title}</h3>
              <p className="heritage-card__text">{card.text}</p>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}

function Heritage() {
  return (
    <section className="heritage">
      <HeritageGroup
        title="Труды и исследования"
        subtitle="Ключевые направления научной, архивной и исследовательской деятельности автора"
        cards={RESEARCH_CARDS}
      />
      <HeritageGroup
        title="Общественный вклад"
        subtitle="Организационная работа с командами и вклад в создание официальной символики Сунтарского улуса"
        cards={CIVIC_CARDS}
      />
    </section>
  );
}

function Atlas() {
  return (
    <section className="atlas-wrap">
      <div className="atlas">
        <div className="atlas__text">
          <div>
            <h2 className="block-title">Интерактивный атлас Сунтарского улуса</h2>
            <p className="block-desc">
              Интерактивная карта наглядно показывает изменения административных границ района и
              наслегов в разные исторические периоды
            </p>
          </div>
          <Link to="/atlas" className="btn">
            Открыть Атлас
          </Link>
        </div>
        <Link
          to="/atlas"
          className="atlas__placeholder"
          style={{ backgroundImage: `url(${naslegiMap})` }}
          aria-label="Открыть интерактивный атлас"
        />
      </div>
    </section>
  );
}

function Publications() {
  return (
    <section className="publications">
      <div className="publications__head">
        <div>
          <h2 className="section-title">Публикации</h2>
          <p className="section-subtitle">
            Полный список книг, в которых автор выступал создателем, редактором, составителем или
            консультантом
          </p>
        </div>
        <Link to="/publications" className="btn">
          Смотреть публикации
        </Link>
      </div>
      <div className="publications__grid">
        {BOOKS.map((b) => (
          <article className="book-card" key={b.title}>
            <img src={b.cover} alt={b.title} className="book-card__cover" />
            <div className="book-card__body">
              <p className="book-card__authors">{b.authors}</p>
              <p className="book-card__title">{b.title}</p>
              <p className="book-card__year">{b.year}</p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

function Gallery() {
  return (
    <section className="gallery">
      <div className="gallery__text">
        <h2 className="block-title">История жизни через фотографии</h2>
        <p className="block-desc">
          Хроника жизни А. Е. Яковлева в лицах, событиях и памятных моментах
        </p>
        <Link to="/gallery" className="btn">
          Открыть Галерею
        </Link>
      </div>
      <div className="gallery__collage">
        <img
          src={gallery3}
          alt="Яковлев А.Е. на публичном мероприятии"
          className="collage collage--tall"
        />
        <img src={gallery1} alt="Яковлев А.Е., портрет" className="collage collage--small" />
        <img src={gallery2} alt="Яковлев А.Е. с коллегами" className="collage collage--wide" />
        <img
          src={gallery4}
          alt="Яковлев А.Е. вручает награду"
          className="collage collage--medium"
        />
      </div>
    </section>
  );
}

function ShareMemories() {
  const subject = encodeURIComponent('Воспоминания об Аркадии Егоровиче');
  const body = encodeURIComponent(
    'Здравствуйте!\n\nХочу поделиться воспоминаниями об Аркадии Егоровиче Яковлеве:\n\n',
  );
  return (
    <section className="share-memories" style={{ backgroundImage: `url(${shareBg})` }}>
      <div className="share-memories__card">
        <div className="share-memories__card_body">
          <h2 className="share-memories__title">Поделитесь воспоминаниями об Аркадии Егоровиче</h2>
          <p className="share-memories__text">
            Если вы знали Аркадия Егоровича, были его учеником, коллегой или другом, пожалуйста,
            поделитесь своими воспоминаниями. Ваши истории, архивные фотографии и тёплые слова
            помогут сохранить наследие этого удивительного человека для будущих поколений
          </p>
          <p className="share-memories__end_text">
            Присылайте ваши материалы нам:
            <br />
            8(411)35-22762/sunddt@mail.ru
          </p>
        </div>
        <a
          href={`mailto:${SHARE_MEMORIES_EMAIL}?subject=${subject}&body=${body}`}
          className="share-memories__btn">
          Поделиться
        </a>
      </div>
    </section>
  );
}

export default function App() {
  return (
    <div className="page">
      <div className="hero-wrapper">
        <Header />
        <Hero />
      </div>
      <main>
        <QuoteBanner />
        <Testimonials />
        <Heritage />
        <Atlas />
        <Publications />
        <Gallery />
        <ShareMemories />
      </main>
      <Footer />
    </div>
  );
}
