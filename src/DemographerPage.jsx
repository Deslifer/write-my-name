import { useState, useRef, useCallback, useEffect } from 'react';
import Header from './Header.jsx';
import Footer from './Footer.jsx';
import { Link } from './router.jsx';
import {
  ETHNOS_CARDS,
  METRIC_BOOKS_PANELS,
  NATURAL_MOVEMENT,
  POPULATION_CARDS,
  ARTICLES_PANEL,
  VIDEOS,
} from './data/demographer.js';
import { ArrowRight24Icon } from './assets/icons/ArrowRight24Icon.jsx';
import { ArrowLeft24Icon } from './assets/icons/ArrowLeft24Icon.jsx';
import { Document32Icon } from './assets/icons/Document32Icon.jsx';
import { Close24Icon } from './assets/icons/Close24Icon.jsx';

// Замените на реальные файлы — просто положите их в
// src/assets/images/demographer/ с этими именами, всё остальное
// подхватится само.
import koreansPhoto from './assets/images/demographer/demographer1.jpg';
import bashkirsPhoto from './assets/images/demographer/demographer2.jpg';
/*import video1Poster from './assets/images/demographer/videos/video-1-poster.jpg';
import video2Poster from './assets/images/demographer/videos/video-2-poster.jpg';

import video2Src from './assets/images/demographer/videos/video-2.mp4';


const VIDEO_POSTERS = [video1Poster, video2Poster];
const VIDEO_SRCS = [video1Src, video2Src];*/
import video1Src from './assets/videos/demographer/demographer1.mp4';
import { Play32Icon } from './assets/icons/Play32Icon.jsx';
const ETHNOS_PHOTOS = [koreansPhoto, bashkirsPhoto];
const VIDEO_POSTERS = [null, null];
const VIDEO_SRCS = [video1Src, null];

function DocRow({ title, href }) {
  const inner = (
    <>
      <span className="demo-row__icon">
        <Document32Icon />
      </span>
      <span className="demo-row__title">{title}</span>
      <span className="demo-row__arrow">
        <ArrowRight24Icon />
      </span>
    </>
  );
  return href ? (
    <a href={href} className="demo-row" target="_blank" rel="noreferrer">
      {inner}
    </a>
  ) : (
    <div className="demo-row demo-row--static">{inner}</div>
  );
}

function DocPanel({ title, items, className = '' }) {
  return (
    <section className={`demo-panel ${className}`}>
      <h2 className="demo-panel__title">{title}</h2>
      <div className="demo-panel__list">
        {items.map((it, i) => (
          <DocRow key={i} title={it.title} href={it.href} />
        ))}
      </div>
    </section>
  );
}

// Карточек в POPULATION_CARDS обычно больше, чем помещается на экране —
// вместо переноса на новую строку ряд горизонтально скроллится, а по краям
// появляются круглые стрелки (как в остальных каруселях сайта): видны только
// когда есть куда листать в соответствующую сторону.
function PopulationScroll({ cards }) {
  const scrollerRef = useRef(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(false);

  const updateArrows = useCallback(() => {
    const el = scrollerRef.current;
    if (!el) return;
    setCanScrollLeft(el.scrollLeft > 4);
    setCanScrollRight(el.scrollLeft + el.clientWidth < el.scrollWidth - 4);
  }, []);

  useEffect(() => {
    updateArrows();
    const el = scrollerRef.current;
    if (!el) return;
    el.addEventListener('scroll', updateArrows);
    window.addEventListener('resize', updateArrows);
    return () => {
      el.removeEventListener('scroll', updateArrows);
      window.removeEventListener('resize', updateArrows);
    };
  }, [updateArrows]);

  const scrollByPage = (dir) => {
    const el = scrollerRef.current;
    if (!el) return;
    el.scrollBy({ left: dir * el.clientWidth * 0.8, behavior: 'smooth' });
  };

  return (
    <div className="demo-population__scroll-wrap">
      {canScrollLeft && (
        <button
          type="button"
          className="round-btn demo-population__arrow demo-population__arrow--left"
          aria-label="Прокрутить назад"
          onClick={() => scrollByPage(-1)}>
          <ArrowLeft24Icon />
        </button>
      )}
      <div className="demo-grid demo-grid--scroll" ref={scrollerRef}>
        {cards.map((c, i) => {
          const inner = (
            <>
              <span className="demo-pop-card__icon">
                <Document32Icon />
              </span>
              <p className="demo-pop-card__title">{c.title}</p>
              <span className="demo-pop-card__date">{c.date}</span>
            </>
          );
          return c.href ? (
            <a href={c.href} className="demo-pop-card" key={i} target="_blank" rel="noreferrer">
              {inner}
            </a>
          ) : (
            <div className="demo-pop-card demo-pop-card--static" key={i}>
              {inner}
            </div>
          );
        })}
      </div>
      {canScrollRight && (
        <button
          type="button"
          className="round-btn demo-population__arrow demo-population__arrow--right"
          aria-label="Прокрутить вперёд"
          onClick={() => scrollByPage(1)}>
          <ArrowRight24Icon />
        </button>
      )}
    </div>
  );
}

export default function DemographerPage() {
  const [videoIndex, setVideoIndex] = useState(null);

  return (
    <div className="page">
      <Header theme="onLight" />

      <main className="demo-page">
        <section className="demo-hero">
          <div className="bio-breadcrumbs bio-breadcrumbs--center">
            <Link to="/">Главная</Link>
            <span>/</span>
            <Link to="/legacy">Наследие краеведа</Link>
            <span>/</span>
            <span>Исследователь-демограф</span>
          </div>
          <h1 className="demo-hero__title">Исследователь-демограф</h1>
          <p className="demo-hero__subtitle">
            Электронная база исторических материалов, переписей и статистических сводок, собранных и
            систематизированных А.Е. Яковлевым
          </p>
        </section>

        <div className="demo-page__inner">
          <section className="demo-section">
            <h2 className="demo-section__title demo-section__title--center">
              Исследования по народам и этносам
            </h2>
            <div className="demo-ethnos-row">
              {ETHNOS_CARDS.map((c, i) => (
                <article className="demo-ethnos-card" key={c.id}>
                  <h3 className="demo-ethnos-card__title">{c.title}</h3>
                  <div className="demo-ethnos-card__photo">
                    <img src={ETHNOS_PHOTOS[i]} alt={c.title} />
                  </div>
                  <p className="demo-ethnos-card__caption">{c.photoCaption}</p>
                  <div className="demo-panel__list">
                    {c.items.map((it, j) => (
                      <DocRow key={j} title={it.title} href={it.href} />
                    ))}
                  </div>
                </article>
              ))}
            </div>
          </section>

          <section className="demo-section">
            <h2 className="demo-section__title demo-section__title--center">Метрические книги</h2>
            <div className="demo-metric-books">
              {METRIC_BOOKS_PANELS.map((p) => (
                <DocPanel key={p.id} title={p.title} items={p.items} />
              ))}
            </div>
          </section>

          <section className="demo-section">
            <h2 className="demo-section__title">Сводки естественного движения</h2>
            <div className="demo-grid demo-grid--4col">
              {NATURAL_MOVEMENT.map((c, i) => {
                const inner = (
                  <>
                    <span className="demo-tile__kicker">{c.year}</span>
                    <p className="demo-tile__title">{c.title}</p>
                  </>
                );
                return c.href ? (
                  <a href={c.href} className="demo-tile" key={i} target="_blank" rel="noreferrer">
                    {inner}
                  </a>
                ) : (
                  <div className="demo-tile" key={i}>
                    {inner}
                  </div>
                );
              })}
            </div>
          </section>

          <section className="demo-section demo-section--population">
            <h2 className="demo-section__title">Численность населения</h2>
            <PopulationScroll cards={POPULATION_CARDS} />
          </section>

          <DocPanel title="Отдельные статьи и ведомости" items={ARTICLES_PANEL} />

          <section className="demo-section">
            <h2 className="demo-section__title">Видеоматериалы</h2>
            <div className="demo-videos">
              {VIDEOS.map((v, i) => (
                <button
                  key={i}
                  type="button"
                  className="demo-video"
                  onClick={() => setVideoIndex(i)}
                  aria-label={`Открыть видео: ${v.label}`}>
                  <img src={VIDEO_POSTERS[i]} alt={v.label} />
                  <span className="demo-video__play">
                    <Play32Icon />
                  </span>
                </button>
              ))}
            </div>
          </section>
        </div>
      </main>

      {videoIndex !== null && (
        <div className="theatre-lightbox" onClick={() => setVideoIndex(null)}>
          <button
            type="button"
            className="theatre-lightbox__close"
            aria-label="Закрыть"
            onClick={() => setVideoIndex(null)}>
            <Close24Icon />
          </button>
          <div className="theatre-lightbox__frame" onClick={(e) => e.stopPropagation()}>
            <video
              src={VIDEO_SRCS[videoIndex]}
              controls
              autoPlay
              style={{ maxWidth: '100%', maxHeight: '85vh' }}
            />
          </div>
        </div>
      )}

      <Footer />
    </div>
  );
}
