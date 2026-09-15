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
import { PERIOD_CARDS, DOCUMENTS, PROMO_BOOK_HREF, LIFE_CARDS } from './data/keyEvents.js';

const INTRO_TEXT =
  'Есть общеизвестные данные, что из Сунтарского района приняли участие в Великой Отечественной войне 2756 человек. Эти данные и сегодня требуют уточнений, документальных подтверждений, детализации. Аркадий Егорович в своих краеведческих исследованиях уделял большое внимание анализу имеющихся данных, выявлению недостающих данных. Приводим работы краеведа Яковлева А.Е., посвящённые изучению жизни района в годы Великой Отечественной войны (статьи, выписки из архивных документов, справки, составленные сводные списки, текст начатой книги об участниках ВОВ). Особого внимания заслуживает скрупулёзное изучение биографии снайпера Петрова Егора Константиновича. Уточнение данных о первом призыве в июле 1941 года также стало открытием краеведа Яковлева А.Е. Для всех, кто интересуется историей края, эти работы могут стать основой для знакомства с жизнью района в годы Великой Отечественной войны и источником для дальнейших исследований.';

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

function PeriodCard({ title, text, href }) {
  return (
    <article className="keyevents-period">
      <div className="keyevents-period__img" />
      <div className="keyevents-period__body">
        <div>
          <h3 className="keyevents-period__title">{title}</h3>
          <p className="keyevents-period__text">{text}</p>
        </div>
        {href ? (
          <a
            href={href}
            className="btn btn--light keyevents-period__btn"
            target="_blank"
            rel="noreferrer">
            Открыть
          </a>
        ) : (
          <Link to="/" className="btn btn--light keyevents-period__btn">
            Открыть
          </Link>
        )}
      </div>
    </article>
  );
}

function LifeCard({ title, text, href }) {
  const inner = (
    <>
      <span className="keyevents-life__tag">Статья</span>
      <div className="keyevents-life__body">
        <h4 className="keyevents-life__title">{title}</h4>
        {(text || !href) && (
          <p className="keyevents-life__text">{text || 'Материал готовится'}</p>
        )}
      </div>
    </>
  );
  return href ? (
    <a href={href} className="keyevents-life" target="_blank" rel="noreferrer">
      {inner}
    </a>
  ) : (
    <article className="keyevents-life">{inner}</article>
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
                <a
                  href={PROMO_BOOK_HREF}
                  className="btn keyevents-promo__btn"
                  target="_blank"
                  rel="noreferrer">
                  Читать
                </a>
              </article>

              <div className="keyevents-doclist">
                {DOCUMENTS.map((d) => (
                  <a href={d.href} className="keyevents-docrow" key={d.title} target="_blank" rel="noreferrer">
                    <span className="keyevents-docrow__icon">
                      <Document32Icon />
                    </span>
                    <span className="keyevents-docrow__title">{d.title}</span>
                    <span className="keyevents-docrow__chevron">
                      <ArrowRight24Icon />
                    </span>
                  </a>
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
