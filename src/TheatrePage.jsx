import { useState } from 'react';
import Header from './Header.jsx';
import Footer from './Footer.jsx';
import { Link } from './router.jsx';
import PlaceholderPhoto from './PlaceholderPhoto.jsx';
import newspaper1 from './assets/images/theatre/newspaper-1.png';

const STAGES = [
  { id: 'researcher', title: 'Время исследователя', photoLabel: 'Автор — А.Е. Яковлев' },
  { id: 'building', title: 'Время здания', photoLabel: 'Здание РДК' },
  {
    id: 'people',
    title: 'Время людей',
    photoLabel: 'Коллектив театра',
    cta: 'Открыть презентацию',
    tinted: true,
  },
];

const GALLERY_TABS = [
  {
    id: 'newspapers',
    label: 'Газетные статьи',
    photos: [
      { label: 'Народнай театр коллективыгар аймныылаах үлэни баҕарабыт', src: newspaper1 },
      { label: 'Народнай театры үөрүүлээхтик аһыы, 2' },
      { label: 'Народнай театры үөрүүлээхтик аһыы, 3' },
      { label: 'Сунтаардааҕы народнай театр айар коллективыгар' },
    ],
  },
  {
    id: 'photochronicle',
    label: 'Фотохроника',
    photos: [{ label: 'Сунтаарга народнай театр маҥнайгы хардыылара' }],
  },
];

export default function TheatrePage() {
  const [activeTab, setActiveTab] = useState(GALLERY_TABS[0].id);
  const [lightboxPhoto, setLightboxPhoto] = useState(null);
  const activePhotos = GALLERY_TABS.find((t) => t.id === activeTab).photos;

  return (
    <div className="page">
      <Header theme="onLight" />

      <main className="theatre-page">
        {/* ============ HERO ============ */}
        <section className="theatre-hero">
          <div className="theatre-hero__bg" />
          <div className="bio-breadcrumbs theatre-hero__crumbs">
            <Link to="/legacy">Наследие краеведа</Link>
            <span>/</span>
            <Link to="/institutions">Учреждения и организации района</Link>
            <span>/</span>
            <span>Народный театр</span>
          </div>
          <div className="theatre-hero__inner">
            <div className="theatre-hero__text">
              <h1 className="theatre-hero__title">Народный театр в Сунтаре</h1>

              <div className="theatre-badge">
                <span className="theatre-badge__icon" aria-hidden="true">
                  🎖
                </span>
                <div className="theatre-badge__text">
                  <p>Материал-победитель «Республиканский конкурс архивных документов»</p>
                  <span className="theatre-badge__more">Подробнее</span>
                </div>
              </div>
            </div>
          </div>

          <div className="theatre-hero__collage">
            <div className="theatre-photo-card theatre-photo-card--1">
              <PlaceholderPhoto label="Коллектив театра" />
            </div>
            <div className="theatre-photo-card theatre-photo-card--2">
              <PlaceholderPhoto label="Здание РДК" />
            </div>
            <div className="theatre-photo-card theatre-photo-card--3">
              <PlaceholderPhoto label="Труппа театра" />
            </div>
          </div>
        </section>

        {/* ============ СКВОЗЬ ВРЕМЯ И АРХИВЫ ============ */}
        <section className="theatre-stages">
          <h2 className="theatre-section-title theatre-section-title--center">
            Сквозь время и архивы
          </h2>
          <p className="theatre-stages__lead">
            Раскрываем пласты истории народного театра Сунтарского улуса глазами его очевидца и
            хранителя – А.Е. Яковлева
          </p>

          <div className="theatre-stages__row">
            {STAGES.map((s) => (
              <div key={s.id} className="theatre-stage-card">
                <div className="theatre-stage-card__text">
                  <h3 className="theatre-stage-card__title">{s.title}</h3>
                  {s.cta && <span className="theatre-stage-card__cta">{s.cta}</span>}
                </div>
                <div
                  className={`theatre-stage-card__photo ${s.tinted ? 'theatre-stage-card__photo--tinted' : ''}`}>
                  <PlaceholderPhoto label={s.photoLabel} />
                </div>
              </div>
            ))}
          </div>

          {/* декоративная нить, соединяющая три этапа — тот же мотив, что и в "Времен связующая нить" */}
          <div className="theatre-thread" aria-hidden="true">
            <span className="theatre-thread__dot" />
            <span className="theatre-thread__dot" />
            <span className="theatre-thread__dot" />
          </div>
        </section>

        {/* ============ АРХИВНЫЕ МАТЕРИАЛЫ ============ */}
        <section className="theatre-archive">
          <div className="theatre-archive__inner">
            <h2 className="theatre-section-title">Архивные материалы</h2>

            <div className="theatre-tabs">
              {GALLERY_TABS.map((t) => (
                <button
                  key={t.id}
                  type="button"
                  className={`theatre-tabs__btn ${activeTab === t.id ? 'theatre-tabs__btn--active' : ''}`}
                  onClick={() => setActiveTab(t.id)}>
                  {t.label}
                </button>
              ))}
            </div>

            <div className="theatre-gallery">
              {activePhotos.map((p, i) => (
                <button
                  key={i}
                  type="button"
                  className="theatre-gallery__photo"
                  onClick={() => setLightboxPhoto(p)}
                  aria-label={`Открыть в полном размере: ${p.label}`}>
                  {p.src ? <img src={p.src} alt={p.label} /> : <PlaceholderPhoto label={p.label} />}
                </button>
              ))}
            </div>
          </div>
        </section>

        {/* ============ СБОРНИК ДОКУМЕНТОВ ============ */}
        <section className="theatre-collection-wrap">
          <div className="theatre-collection">
            <div className="theatre-collection__book">
              <PlaceholderPhoto label="«Первые шаги Народного театра в Сунтаре (1961–1976 гг.)». Сборник документов" />
            </div>
            <div className="theatre-collection__text">
              <h3 className="theatre-collection__title">
                «Первые шаги Народного театра в Сунтаре (1961 – 1976 гг.)»
              </h3>
              <span className="theatre-collection__year">2011 г.</span>
              <p className="theatre-collection__desc">
                Сборник документов о первых годах Сунтарского народного театра (1961–1976 гг.),
                составленный А.Е. Яковлевым, А.В. Антоновой и Л.П. Степановой
              </p>
              <button type="button" className="theatre-collection__cta">
                Скачать
              </button>
            </div>
          </div>
        </section>
      </main>

      <Footer />

      {/* ============ ЛАЙТБОКС: фото в полный размер ============ */}
      {lightboxPhoto && (
        <div className="theatre-lightbox" onClick={() => setLightboxPhoto(null)}>
          <button
            type="button"
            className="theatre-lightbox__close"
            aria-label="Закрыть"
            onClick={() => setLightboxPhoto(null)}>
            ✕
          </button>
          <div className="theatre-lightbox__frame" onClick={(e) => e.stopPropagation()}>
            {lightboxPhoto.src ? (
              <img src={lightboxPhoto.src} alt={lightboxPhoto.label} />
            ) : (
              <PlaceholderPhoto label={lightboxPhoto.label} />
            )}
          </div>
        </div>
      )}
    </div>
  );
}
