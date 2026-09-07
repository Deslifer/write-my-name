import { useState } from 'react';
import { Link } from './router.jsx';
import Header from './Header.jsx';
import Footer from './Footer.jsx';
import heroBg from './assets/hero-bg.jpg';
import portrait from './assets/portrait.png';
import avatar1 from './assets/avatar1.jpg';
import avatar2 from './assets/avatar2.jpg';
import avatar3 from './assets/avatar3.jpg';
import avatar4 from './assets/avatar4.jpg';
import avatar5 from './assets/avatar5.jpg';
import avatar6 from './assets/avatar6.jpg';
import book1 from './assets/book1.jpg';
import book2 from './assets/book2.jpg';
import book3 from './assets/book3.jpg';
import book4 from './assets/book4.jpg';
import book5 from './assets/book5.jpg';
import gallery1 from './assets/gallery1.jpg';
import gallery2 from './assets/gallery2.jpg';
import gallery3 from './assets/gallery3.jpg';
import gallery4 from './assets/gallery4.jpg';
import naslegiMap from './assets/images/atlas/naslegi-map.png';
import { IconBook } from './assets/svg/IconBook.jsx';
import { IconFlag } from './assets/svg/IconFlag.jsx';
import { IconArchive } from './assets/svg/IconArchive.jsx';
import { IconSnowflake } from './assets/svg/IconSnowflake.jsx';
import { IconUsers } from './assets/svg/IconUsers.jsx';

const ArrowIcon = ({ dir = 'left' }) => (
  <svg
    width="20"
    height="20"
    viewBox="0 0 20 20"
    fill="none"
    style={{ transform: dir === 'right' ? 'rotate(180deg)' : 'none' }}
    aria-hidden="true">
    <path
      d="M12.5 4.5L6 10l6.5 5.5"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

const QUOTES = [
  {
    text: '«Дьон-сэргэ туһугар олохсутун анаан туран үлэлээбит үлэҕит уонна дьоҥҥо оҥорбут үтүөлэргит олоҥхо дойдута Сунтаарым олохтоохторун өйдөрүгэр-санааларыгар үйэ-саас тухары үтүө өйдөбул буолан хаалыахтара»',
    name: 'Акимов Александр Константинович',
    role: 'Профессор, экономическай билим доктора',
    avatar: avatar1,
  },
  {
    text: '«Архыып докумуоннарын чинньийэн суруйбут, дакаастаабыт үлэтин түмүгэр, билигин Сунтаар улууһун дьоно-сэргэтэ төрүттэммит сылларын, күннэрин өрө көтөҕүллэн туран үөрүүлээхтик бырааһынньыктыыллар. Кини кэннигэр хаалларбыт сырдык кэриэһэ — күн сирин көрдөрбүт кинигэлэрэ, айымньылаах нэһилиэстибэтэ»',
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
    role: 'Директор ИГИиПМНС СО РАН ФИЦ ЯНЦ СО РАН в 2023–2026 гг., д. и. н., засл. деятель науки РС (Я), академик АН РС (Я)',
    avatar: avatar4,
  },

  {
    text: '«Аркадий Егорович Яковлев олорбут олоҕо, үлэтэ-хамнаһа миэхэ билим эйгэтигэр биир бастыҥ, чаҕылхай холобур буолар. Кини улахан буукубаттан суруллар ДЬИҤНЭЭХ УЧУОНАЙ этэ. Кэнэҕэһин кини үлэлэрэ билим хараҕынан ырытыллыахтара уонна киэҥ эйгэҕэ тахсыахтара диэн бүк эрэнэбин»',
    name: 'Николаев Егор Револьевич ',
    role: 'Тыл билим. хандьыдаата, СӨ үөрэҕириитин туйгуна, РФ суруналыыстарын сойууһун чилиэнэ, ИГИиПМНС саха тылын салаатын үлэһитэ',
    avatar: avatar5,
  },
  {
    text: '«Яковлев Аркадий Егорович ис сүрэҕиттэн кыһаллан туран төрөөбүт дойдутун историятын дьаныһан үөрэппит-чинчийбит үлэлэрин, таһаартарбыт кинигэлэрин, хаалларбыт кылаатын үйэтитэргэ кэлэр көлүөнэлэрбитигэр ахта-саныы, сырдата туруохпут»',
    name: 'Григорьев Анатолий Васильевич',
    role: 'Сунтаар улууһун Баһылыга',
    avatar: avatar6,
  },
];

const HERITAGE_CARDS = [
  {
    icon: <IconBook />,
    title: 'Наследие краеведа',
    text: 'Статьи, летописи, исследования об истории района, его учреждениях, храмах и выдающихся земляках',
    to: '/legacy',
  },
  {
    icon: <IconFlag />,
    title: 'Географ-историк',
    text: 'Карты, атласы, административное устройство, трансформация границ и истории наслегов Сунтарского улуса',
    to: '/legacy',
  },
  {
    icon: <IconArchive />,
    title: 'Исследователь-демограф',
    text: 'Статистические таблицы, статьи о демографии, архивные справки о национальных группах',
    to: '/legacy',
  },
  {
    icon: <IconSnowflake />,
    title: 'Символы муниципалитета',
    text: 'Герб и флаг, учреждение памятных дней, история официальной символики и правители Сунтарского улуса',
    to: '/legacy',
  },
  {
    icon: <IconUsers />,
    title: 'Выстраивая команды',
    text: 'Руководство секциями «Шаг в будущее», развитие архивного дела, совместные краеведческие проекты',
    to: '/legacy',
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
    <section className="hero">
      <div className="hero__bg" style={{ backgroundImage: `url(${heroBg})` }} />
      <div className="hero__gradient" />
      <div className="hero__inner">
        <img src={portrait} alt="Аркадий Егорович Яковлев" className="hero__portrait" />
        <div className="hero__text">
          <span className="hero__years">1976–2024</span>
          <h1 className="hero__title">Напишите имя мое…</h1>
          <p className="hero__desc">
            Сайт памяти Аркадия Егоровича Яковлева — историка, географа, педагога, архивиста,
            краеведа и патриота
          </p>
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
              <ArrowIcon dir="left" />
            </button>
            <button
              className="round-btn"
              aria-label="Следующие цитаты"
              disabled={isLast}
              onClick={() => setActive((a) => Math.min(a + 1, pages.length - 1))}>
              <ArrowIcon dir="right" />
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

function Heritage() {
  return (
    <section className="heritage">
      <div className="heritage__head">
        <h2 className="section-title">Наследие Яковлева А.Е.</h2>
        <p className="section-subtitle">
          Исследуйте ключевые направления научной, архивной и общественной деятельности автора
        </p>
      </div>
      <div className="heritage__grid">
        {HERITAGE_CARDS.map((card) => (
          <Link to={card.to} className="heritage-card" key={card.title}>
            <div className="heritage-card__icon">{card.icon}</div>
            <div className="heritage-card__body">
              <h3 className="heritage-card__title">{card.title}</h3>
              <p className="heritage-card__text">{card.text}</p>
            </div>
          </Link>
        ))}
      </div>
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
              Интерактивная карта наглядно показывает, как менялись административные границы,
              исчезали и появлялись наслеги в разные исторические эпохи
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
          <h2 className="section-title">Публикаторская деятельность</h2>
          <p className="section-subtitle">
            Полный список книг и статей, в которых автор выступал создателем, редактором,
            составителем или консультантом
          </p>
        </div>
        <Link to="/publications" className="btn btn--outline">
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
      </main>
      <Footer />
    </div>
  );
}
