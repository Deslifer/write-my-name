import { useState } from 'react';
import { Link } from './router.jsx';
import Header from './Header.jsx';
import Footer from './Footer.jsx';
import heroBg from './assets/hero-bg.jpg';
import portrait from './assets/portrait.png';
import avatar1 from './assets/avatar1.jpg';
import avatar2 from './assets/avatar2.jpg';
import avatar3 from './assets/avatar3.jpg';
import book1 from './assets/book1.jpg';
import book2 from './assets/book2.jpg';
import book3 from './assets/book3.jpg';
import book4 from './assets/book4.jpg';
import book5 from './assets/book5.jpg';
import gallery1 from './assets/gallery1.jpg';
import gallery2 from './assets/gallery2.jpg';
import gallery3 from './assets/gallery3.jpg';
import gallery4 from './assets/gallery4.jpg';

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
      stroke="#2C2822"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

const IconBook = () => (
  <svg width="32" height="32" viewBox="0 0 32 32" fill="none" aria-hidden="true">
    <rect x="6" y="5" width="18" height="18" rx="2" stroke="#2C2822" strokeWidth="2" />
    <line x1="12" y1="12" x2="21" y2="12" stroke="#2C2822" strokeWidth="2" />
    <line x1="12" y1="17" x2="21" y2="17" stroke="#2C2822" strokeWidth="2" />
    <line x1="12" y1="5" x2="12" y2="23" stroke="#2C2822" strokeWidth="2" />
  </svg>
);

const IconFlag = () => (
  <svg width="32" height="32" viewBox="0 0 32 32" fill="none" aria-hidden="true">
    <rect x="8" y="4" width="9" height="12" stroke="#2C2822" strokeWidth="2" />
    <rect x="17" y="7" width="9" height="12" stroke="#2C2822" strokeWidth="2" />
    <line x1="8" y1="4" x2="8" y2="28" stroke="#2C2822" strokeWidth="2" />
  </svg>
);

const IconArchive = () => (
  <svg width="32" height="32" viewBox="0 0 32 32" fill="none" aria-hidden="true">
    <rect x="4" y="4" width="24" height="24" stroke="#2C2822" strokeWidth="2" />
  </svg>
);

const IconSnowflake = () => (
  <svg width="32" height="32" viewBox="0 0 32 32" fill="none" aria-hidden="true">
    <rect
      x="12.5"
      y="1"
      width="7"
      height="7"
      rx="1"
      transform="rotate(45 16 4.5)"
      stroke="#2C2822"
      strokeWidth="2"
    />
    <rect
      x="12.5"
      y="23"
      width="7"
      height="7"
      rx="1"
      transform="rotate(45 16 26.5)"
      stroke="#2C2822"
      strokeWidth="2"
    />
    <rect
      x="1"
      y="12.5"
      width="7"
      height="7"
      rx="1"
      transform="rotate(45 4.5 16)"
      stroke="#2C2822"
      strokeWidth="2"
    />
    <rect
      x="23"
      y="12.5"
      width="7"
      height="7"
      rx="1"
      transform="rotate(45 27.5 16)"
      stroke="#2C2822"
      strokeWidth="2"
    />
    <rect
      x="12.5"
      y="12.5"
      width="7"
      height="7"
      rx="1"
      transform="rotate(45 16 16)"
      stroke="#2C2822"
      strokeWidth="2"
    />
  </svg>
);

const IconUsers = () => (
  <svg width="32" height="32" viewBox="0 0 32 32" fill="none" aria-hidden="true">
    <circle cx="16" cy="11" r="4.5" stroke="#2C2822" strokeWidth="2" />
    <path d="M6 27c0-5.5 4.5-9 10-9s10 3.5 10 9" stroke="#2C2822" strokeWidth="2" />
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
    text: 'Здесь будет другой текст',
    name: 'Юрганова Инна Игоревна',
    role: 'Доктор исторических наук, ведущий научный сотрудник Центра истории религии и церкви',
    avatar: avatar3,
  },
  {
    text: '«Архыып докумуоннарын чинньийэн суруйбут, дакаастаабыт үлэтин түмүгэр, билигин Сунтаар улууһун дьоно-сэргэтэ төрүттэммит сылларын, күннэрин өрө көтөҕүллэн туран үөрүүлээхтик бырааһынньыктыыллар. Кини кэннигэр хаалларбыт сырдык кэриэһэ — күн сирин көрдөрбүт кинигэлэрэ, айымньылаах нэһилиэстибэтэ»',
    name: 'Петров Пантелеймон Пантелеймонович',
    role: 'Историческай наука кандидата, ИГИиПМНС билим аҕа үлэһитэ',
    avatar: avatar2,
  },

  {
    text: 'Здесь будет другой текст',
    name: 'Юрганова Инна Игоревна',
    role: 'Доктор исторических наук, ведущий научный сотрудник Центра истории религии и церкви',
    avatar: avatar3,
  },
  {
    text: '«Дьон-сэргэ туһугар олохсутун анаан туран үлэлээбит үлэҕит уонна дьоҥҥо оҥорбут үтүөлэргит олоҥхо дойдута Сунтаарым олохтоохторун өйдөрүгэр-санааларыгар үйэ-саас тухары үтүө өйдөбул буолан хаалыахтара»',
    name: 'Акимов Александр Константинович',
    role: 'Профессор, экономическай билим доктора',
    avatar: avatar1,
  },
];

const HERITAGE_CARDS = [
  {
    icon: <IconBook />,
    title: 'Наследие краеведа',
    text: 'Статьи, летописи, исследования об истории района, его учреждениях, храмах и выдающихся земляках',
  },
  {
    icon: <IconFlag />,
    title: 'Географ-историк',
    text: 'Карты, атласы, административное устройство, трансформация границ и истории наслегов Сунтарского улуса',
  },
  {
    icon: <IconArchive />,
    title: 'Исследователь-демограф',
    text: 'Статистические таблицы, статьи о демографии, архивные справки о национальных группах',
  },
  {
    icon: <IconSnowflake />,
    title: 'Символы муниципалитета',
    text: 'Герб и флаг, учреждение памятных дней, история официальной символики и правители Сунтарского улуса',
  },
  {
    icon: <IconUsers />,
    title: 'Выстраивая команды',
    text: 'Руководство секциями «Шаг в будущее», развитие архивного дела, совместные краеведческие проекты',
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
          <p className="section-subtitle">
            Воспоминания коллег, ученых и земляков о жизненном пути, научном наследии и вкладе А. Е.
            Яковлева
          </p>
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
          <article className="heritage-card" key={card.title}>
            <div className="heritage-card__icon">{card.icon}</div>
            <div className="heritage-card__body">
              <h3 className="heritage-card__title">{card.title}</h3>
              <p className="heritage-card__text">{card.text}</p>
            </div>
          </article>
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
        <Link to="/atlas" className="atlas__placeholder" aria-label="Открыть интерактивный атлас" />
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
        <button className="btn btn--outline">Смотреть публикации</button>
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

function Encyclopedia() {
  return (
    <section className="encyclopedia">
      <div className="encyclopedia__head">
        <div>
          <h2 className="section-title">Энциклопедия района</h2>
          <p className="section-subtitle">
            Рыбатекст поможет дизайнеру, верстальщику, вебмастеру сгенерировать несколько абзацев
            более менее осмысленного текста рыбы на русском языке
          </p>
        </div>
        <button className="btn">Открыть Атлас</button>
      </div>
      <div className="encyclopedia__grid">
        <div className="encyclopedia__placeholder" />
        <div className="encyclopedia__placeholder" />
        <div className="encyclopedia__placeholder" />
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
        <Encyclopedia />
      </main>
      <Footer />
    </div>
  );
}
