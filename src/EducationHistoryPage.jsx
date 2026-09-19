import { useState } from 'react';
import Header from './Header.jsx';
import Footer from './Footer.jsx';
import { Link } from './router.jsx';
import { ERAS, PRESENTATION, PANELS, CLIPPINGS } from './data/educationHistory.js';
import { Close24Icon } from './assets/icons/Close24Icon.jsx';

// Замените на реальные файлы — просто положите их в
// src/assets/images/education-history/ (и .../clippings/) и поправьте
// пути ниже, всё остальное подхватится само.
import heroBg from './assets/images/education-history/hero-bg.jpg';
import presentationPhoto1 from './assets/images/education-history/presentation-1.jpg';
import presentationPhoto2 from './assets/images/education-history/presentation-2.jpg';
import presentationPhoto3 from './assets/images/education-history/presentation-3.jpg';
import clipping1 from './assets/images/education-history/clippings/clipping-1.jpg';
import clipping2 from './assets/images/education-history/clippings/clipping-2.jpg';
import clipping3 from './assets/images/education-history/clippings/clipping-3.jpg';
import clipping4 from './assets/images/education-history/clippings/clipping-4.jpg';
import { Document32Icon } from './assets/icons/Document32Icon.jsx';
import { ArrowRight24Icon } from './assets/icons/ArrowRight24Icon.jsx';

const CLIPPING_IMAGES = [clipping1, clipping2, clipping3, clipping4];

function DocRow({ title, href }) {
  const inner = (
    <>
      <span className="edu-row__icon">
        <Document32Icon />
      </span>
      <span className="edu-row__title">{title}</span>
      <span className="edu-row__arrow">
        <ArrowRight24Icon />
      </span>
    </>
  );
  return href ? (
    <a href={href} className="edu-row" target="_blank" rel="noreferrer">
      {inner}
    </a>
  ) : (
    <div className="edu-row edu-row--static">{inner}</div>
  );
}

function DocPanel({ title, items }) {
  return (
    <section className="edu-panel">
      <h2 className="edu-panel__title">{title}</h2>
      <div className="edu-panel__list">
        {items.map((it, i) => (
          <DocRow key={i} title={it.title} href={it.href} />
        ))}
      </div>
    </section>
  );
}

function TopicCard({ kicker, title, desc, href }) {
  const inner = (
    <>
      <span className="edu-card__kicker">{kicker}</span>
      <p className="edu-card__title">{title}</p>
      {desc && <span className="edu-card__desc">{desc}</span>}
    </>
  );
  return href ? (
    <a href={href} className="edu-card edu-card--linked" target="_blank" rel="noreferrer">
      {inner}
    </a>
  ) : (
    <div className="edu-card">{inner}</div>
  );
}

export default function EducationHistoryPage() {
  const [lightboxIndex, setLightboxIndex] = useState(null);
  const lightboxSrc = lightboxIndex !== null ? CLIPPING_IMAGES[lightboxIndex] : null;

  return (
    <div className="page">
      <Header theme="onLight" />

      <main className="edu-history">
        <section className="edu-hero" style={{ backgroundImage: `url(${heroBg})` }}>
          <div className="bio-breadcrumbs bio-breadcrumbs--center">
            <Link to="/">Главная</Link>
            <span>/</span>
            <Link to="/legacy">Наследие краеведа</Link>
            <span>/</span>
            <span>История народного образования, школ района</span>
          </div>
          <h1 className="edu-hero__title">История народного образования, школ района</h1>
        </section>

        <div className="edu-history__inner">
          {ERAS.map((era) => (
            <section className="edu-era" key={era.id}>
              <div className="edu-era__head">
                <h2 className="edu-era__title">{era.title}</h2>
                <span className="edu-era__label">{era.era}</span>
              </div>
              <div className={`edu-grid ${era.columns === 3 ? 'edu-grid--3col' : ''}`}>
                {era.cards.map((c, i) => (
                  <TopicCard key={i} {...c} />
                ))}
              </div>

              {/* Панель с презентацией показывается только после первого
                  (дореволюционного) блока карточек — как в макете. */}
              {era.id === 'pre-revolution' && (
                <div className="edu-presentation">
                  <div className="edu-presentation__collage">
                    <div className="edu-presentation__photo edu-presentation__photo--main">
                      <img src={presentationPhoto1} alt="" />
                    </div>
                    <div className="edu-presentation__photo edu-presentation__photo--small">
                      <img src={presentationPhoto2} alt="" />
                    </div>
                    <div className="edu-presentation__photo edu-presentation__photo--wide">
                      <img src={presentationPhoto3} alt="" />
                    </div>
                  </div>
                  <div className="edu-presentation__text">
                    <span className="edu-presentation__kicker">{PRESENTATION.kicker}</span>
                    <h3 className="edu-presentation__title">{PRESENTATION.title}</h3>
                    {PRESENTATION.fileHref ? (
                      <a
                        href={PRESENTATION.fileHref}
                        target="_blank"
                        rel="noreferrer"
                        className="edu-presentation__btn">
                        {PRESENTATION.buttonLabel}
                      </a>
                    ) : (
                      <button type="button" className="edu-presentation__btn" disabled>
                        {PRESENTATION.buttonLabel}
                      </button>
                    )}
                  </div>
                </div>
              )}
            </section>
          ))}

          {PANELS.map((p) => (
            <DocPanel key={p.id} title={p.title} items={p.items} />
          ))}

          <section className="edu-clippings">
            <div className="edu-clippings__head">
              <h2 className="edu-clippings__title">Газетные вырезки</h2>
              <Link to="/legacy/education-history/clippings" className="edu-clippings__btn">
                Открыть галерею
              </Link>
            </div>
            <div className="edu-clippings__row">
              {CLIPPINGS.map((c, i) => (
                <button
                  key={i}
                  type="button"
                  className="edu-clippings__thumb"
                  onClick={() => setLightboxIndex(i)}
                  aria-label={`Открыть в полном размере: ${c.alt}`}>
                  <img src={CLIPPING_IMAGES[i]} alt={c.alt} />
                </button>
              ))}
            </div>
          </section>
        </div>
      </main>

      {lightboxSrc && (
        <div className="theatre-lightbox" onClick={() => setLightboxIndex(null)}>
          <button
            type="button"
            className="theatre-lightbox__close"
            aria-label="Закрыть"
            onClick={() => setLightboxIndex(null)}>
            <Close24Icon />
          </button>
          <div className="theatre-lightbox__frame" onClick={(e) => e.stopPropagation()}>
            <img src={lightboxSrc} alt={CLIPPINGS[lightboxIndex]?.alt || ''} />
          </div>
        </div>
      )}

      <Footer />
    </div>
  );
}
