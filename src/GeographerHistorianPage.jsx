import Header from './Header.jsx';
import Footer from './Footer.jsx';
import { Link } from './router.jsx';
import { MAP_TILES, PANELS } from './data/geographerHistorian.js';

// Замените на реальные файлы — просто положите их в
// src/assets/images/geographer-historian/ с этими именами и порядком,
// соответствующим MAP_TILES в data/geographerHistorian.js.
import mapTile1 from './assets/images/geographer-historian/map-tile-1.jpg';
import mapTile2 from './assets/images/geographer-historian/map-tile-2.jpg';
import mapTile3 from './assets/images/geographer-historian/map-tile-3.jpg';
import mapTile4 from './assets/images/geographer-historian/map-tile-4.jpg';
import mapTile5 from './assets/images/geographer-historian/map-tile-5.jpg';
import mapTile6 from './assets/images/geographer-historian/map-tile-6.jpg';
import { Document32Icon } from './assets/icons/Document32Icon.jsx';
import { ArrowRight24Icon } from './assets/icons/ArrowRight24Icon.jsx';

const MAP_TILE_IMAGES = [mapTile1, mapTile2, mapTile3, mapTile4, mapTile5, mapTile6];

function DocRow({ title, href }) {
  const inner = (
    <>
      <span className="geo-row__icon">
        <Document32Icon />
      </span>
      <span className="geo-row__title">{title}</span>
      <span className="geo-row__arrow">
        <ArrowRight24Icon />
      </span>
    </>
  );
  return href ? (
    <a href={href} className="geo-row" target="_blank" rel="noreferrer">
      {inner}
    </a>
  ) : (
    <div className="geo-row geo-row--static">{inner}</div>
  );
}

function DocPanel({ title, items }) {
  return (
    <section className="geo-panel">
      <h2 className="geo-panel__title">{title}</h2>
      <div className="geo-panel__list">
        {items.map((it, i) => (
          <DocRow key={i} title={it.title} href={it.href} />
        ))}
      </div>
    </section>
  );
}

export default function GeographerHistorianPage() {
  return (
    <div className="page">
      <Header theme="onLight" />

      <main className="geo-history">
        <section className="geo-hero">
          <div className="bio-breadcrumbs bio-breadcrumbs--center">
            <Link to="/">Главная</Link>
            <span>/</span>
            <span>Географ-историк</span>
          </div>
          <h1 className="geo-hero__title">Географ-историк</h1>
          <p className="geo-hero__subtitle">
            Изучение и сбор материалов по географии, топонимике, административной истории
            Сунтарского района, проделанные Яковлевым А.Е. в составе творческой группы учителей
            географии Сунтарского района и самостоятельно
          </p>
        </section>

        <div className="geo-history__inner">
          <div className="geo-tiles">
            {MAP_TILES.map((t, i) => (
              <Link to={t.to} className="geo-tile" key={i}>
                <div className="geo-tile__cover">
                  <img src={MAP_TILE_IMAGES[i]} alt={t.title} />
                </div>
                <p className="geo-tile__title">{t.title}</p>
              </Link>
            ))}
          </div>

          {PANELS.map((p) => (
            <DocPanel key={p.id} title={p.title} items={p.items} />
          ))}
        </div>
      </main>

      <Footer />
    </div>
  );
}
