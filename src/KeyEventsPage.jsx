import { useState, useEffect } from 'react';
import Header from './Header.jsx';
import Footer from './Footer.jsx';
import { Link } from './router.jsx';
import { Document32Icon } from './assets/icons/Document32Icon.jsx';
import { ArrowRight24Icon } from './assets/icons/ArrowRight24Icon.jsx';
import keyEvents3 from './assets/images/key-events/key-events3.jpg';
import keyEvents4 from './assets/images/key-events/key-events4.jpg';
import keyEvents5 from './assets/images/key-events/key-events5.jpg';
import keyEvents6 from './assets/images/key-events/key-events6.jpg';

const INTRO_TEXT =
  'Есть общеизвестные данные, что из Сунтарского района приняли участие в Великой Отечественной войне 2756 человек. Эти данные и сегодня требуют уточнений, документальных подтверждений, детализации. Аркадий Егорович в своих краеведческих исследованиях уделял большое внимание анализу имеющихся данных, выявлению недостающих данных. Приводим работы краеведа Яковлева А.Е., посвящённые изучению жизни района в годы Великой Отечественной войны (статьи, выписки из архивных документов, справки, составленные сводные списки, текст начатой книги об участниках ВОВ). Особого внимания заслуживает скрупулёзное изучение биографии снайпера Петрова Егора Константиновича. Уточнение данных о первом призыве в июле 1941 года также стало открытием краеведа Яковлева А.Е. Для всех, кто интересуется историей края, эти работы могут стать основой для знакомства с жизнью района в годы Великой Отечественной войны и источником для дальнейших исследований.';

// Две вводные темы — по замыслу макета ведут в Атлас (там, судя по всему,
// со временем появятся привязанные к этим периодам года/территории).
const PERIOD_CARDS = [
  {
    title: 'Гражданская война на территории района',
    text: 'Хроника антисоветского восстания, боёв в Привилюйске и экспедиции Ивана Строда, завершившейся уникальным мирным соглашением и всеобщей амнистией',
  },
  {
    title: 'Коллективизация с 1930 по 1942 гг.',
    text: 'За этот период количество объединённых крестьянских дворов выросло почти в 10 раз — с 503 хозяйств до более чем 5 тысяч на пике коллективизации',
  },
];

// Список документов/материалов о участниках войны. Отдельных страниц под
// каждый пункт пока нет — как появятся, достаточно проставить `to`.
const DOCUMENTS = [
  'Боевой путь снайпера Петрова Е.К.',
  'Призывы на фронт',
  'Свод книги «Сунтаардар сэрии сылларыгар»',
  'Автобиографии ветеранов',
  'Автобиографии ветеранов Крестяхского наслега',
  'Сунтарцы в Крыму',
  'Книга памяти Сунтарского улуса',
  'Сунтарцы — участники Курской битвы',
];

// "Жизнь Сунтарского района в годы войны" — сетка карточек-статей. У части
// уже есть готовое описание, у части — материал ещё готовится (просто не
// показываем плейсхолдер-слово "Описание" как будто это настоящий текст).
const LIFE_CARDS = [
  {
    title: 'Наслега района к 1941 г.',
    text: 'Систематизированные данные о 35 наслегах Сунтарского района со времен ВОВ, актуализированные названия и границы на основе переписи 1939 года и краеведческих материалов',
  },
  {
    title: 'Колхозы Сунтарского района к 1940 г.',
    text: 'Публикация содержит сводную таблицу «Наслега и колхозы Сунтарского района к 1941 году», составленную А. Е. Яковлевым для книги «Во имя жизни» (2015 г.)',
  },
  {
    title: 'Руководители учреждений во время Великой Отечественной войны',
    text: 'Списки фиксируют пофамильный состав и точные даты кадровых изменений руководителей наслежных советов',
  },
  { title: 'Причины и последствия голода Великой Отечественной войны', text: '' },
  { title: 'Демографические потери', text: '' },
  { title: 'Отчёт Сунтарского РОНО за годы Великой Отечественной войны', text: '' },
  { title: 'Список награждённых медалью «За доблестный труд»', text: '' },
  { title: 'Помощь семьям фронтовиков', text: '' },
  { title: 'Количество скота', text: '' },
  { title: 'Таблица награждённых по наслегам', text: '' },
];

const DocIcon = () => (
  <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true">
    <rect x="4" y="2" width="12" height="16" rx="1.5" stroke="#13110E" strokeWidth="1.4" />
    <path d="M7.5 8h5M7.5 11.5h3" stroke="#13110E" strokeWidth="1.4" strokeLinecap="round" />
  </svg>
);

const ChevronRight = () => (
  <svg width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden="true">
    <path
      d="M6.5 3.5L12 9l-5.5 5.5"
      stroke="#82796A"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

function ReadMoreModal({ open, onClose }) {
  useEffect(() => {
    if (!open) return;
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [open, onClose]);

  return (
    <>
      <div
        className={`legacy-modal__backdrop ${open ? 'legacy-modal__backdrop--open' : ''}`}
        onClick={onClose}
      />
      <div
        className={`legacy-modal ${open ? 'legacy-modal--open' : ''}`}
        role="dialog"
        aria-modal="true">
        <button className="legacy-modal__close" onClick={onClose} aria-label="Закрыть">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
            <path
              d="M6 6l12 12M18 6L6 18"
              stroke="#2C2822"
              strokeWidth="1.6"
              strokeLinecap="round"
            />
          </svg>
        </button>
        <div className="legacy-modal__scroll">
          <p className="legacy-modal__p">{INTRO_TEXT}</p>
        </div>
        <div className="legacy-modal__fade" />
      </div>
    </>
  );
}

function PeriodCard({ title, text }) {
  return (
    <article className="keyevents-period">
      <div className="keyevents-period__img" />
      <div className="keyevents-period__body">
        <div>
          <h3 className="keyevents-period__title">{title}</h3>
          <p className="keyevents-period__text">{text}</p>
        </div>
        <Link to="/" className="btn btn--light keyevents-period__btn">
          Открыть
        </Link>
      </div>
    </article>
  );
}

function LifeCard({ title, text }) {
  return (
    <article className="keyevents-life">
      <span className="keyevents-life__tag">Статья</span>
      <div className="keyevents-life__body">
        <h4 className="keyevents-life__title">{title}</h4>
        <p className="keyevents-life__text">{text || 'Материал готовится'}</p>
      </div>
    </article>
  );
}

export default function KeyEventsPage() {
  const [modalOpen, setModalOpen] = useState(false);

  return (
    <div className="page">
      <Header theme="onLight" />

      <main className="keyevents-page">
        <div className="keyevents-page__inner">
          <div className="bio-breadcrumbs bio-breadcrumbs--center">
            <Link to="/legacy">Наследие</Link>
            <span>/</span>
            <span>Ключевые события в истории района</span>
          </div>

          <div className="keyevents-page__head">
            <h1 className="awards-page__title">Ключевые события в истории района</h1>
            <div className="legacy-page__intro">
              <p className="legacy-page__intro-text">{INTRO_TEXT}</p>
              <button className="legacy-page__more-btn" onClick={() => setModalOpen(true)}>
                Читать полностью
              </button>
            </div>
          </div>

          {/* Гражданская война / Коллективизация */}
          <div className="keyevents-periods">
            {PERIOD_CARDS.map((c) => (
              <PeriodCard key={c.title} {...c} />
            ))}
          </div>

          {/* Великая Отечественная война — личная история */}
          <section className="keyevents-section">
            <h2 className="keyevents-section__title">
              Великая Отечественная война 1941 – 1945 гг.
            </h2>
            <div className="keyevents-feature">
              <div className="keyevents-feature__body">
                <p className="keyevents-feature__label">Личная история</p>
                <h3 className="keyevents-feature__title">У каждого из нас своя история войны</h3>
                <p className="keyevents-feature__text">
                  Автор делится своим личным отношением к Великой Отечественной войне — через память
                  семьи и воспоминания первой учительницы
                </p>
                <Link to="/key-events/war-history" className="btn keyevents-feature__btn">
                  Читать историю
                </Link>
              </div>
              <div className="keyevents-feature__collage">
                <div className="keyevents-feature__photo keyevents-feature__photo--main">
                  <img src={keyEvents5} />
                </div>
                <div className="keyevents-feature__photo keyevents-feature__photo--a">
                  <img src={keyEvents3} />
                </div>
                <div className="keyevents-feature__photo keyevents-feature__photo--b">
                  <img src={keyEvents4} />
                </div>
              </div>
            </div>
          </section>

          {/* Участники ВОВ */}
          <section className="keyevents-section">
            <h2 className="keyevents-section__title">Участники Великой Отечественной войны</h2>
            <div className="keyevents-participants">
              <article className="keyevents-promo">
                <div className="keyevents-promo__img">
                  <img src={keyEvents6} />
                </div>
                <span className="keyevents-promo__year">2011 г.</span>
                <h3 className="keyevents-promo__title">«Я, участник Великой Отечественной...»</h3>
                <p className="keyevents-promo__text">
                  В сборник вошли 130 автобиографий участников Великой Отечественной войны 1941–1945
                  гг., проживавших в Сунтарском улусе
                </p>
                <button className="btn keyevents-promo__btn" type="button">
                  Читать
                </button>
              </article>

              <div className="keyevents-doclist">
                {DOCUMENTS.map((d) => (
                  <div className="keyevents-docrow" key={d}>
                    <span className="keyevents-docrow__icon">
                      <Document32Icon />
                    </span>
                    <span className="keyevents-docrow__title">{d}</span>
                    <span className="keyevents-docrow__chevron">
                      <ArrowRight24Icon />
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* Жизнь района в годы войны */}
          <section className="keyevents-section">
            <h2 className="keyevents-section__title">Жизнь Сунтарского района в годы войны</h2>
            <div className="keyevents-life-grid">
              {LIFE_CARDS.map((c) => (
                <LifeCard key={c.title} {...c} />
              ))}
            </div>
          </section>
        </div>
      </main>

      <ReadMoreModal open={modalOpen} onClose={() => setModalOpen(false)} />

      <Footer />
    </div>
  );
}
