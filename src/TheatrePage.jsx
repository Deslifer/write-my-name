import { useState, useEffect } from 'react';
import Header from './Header.jsx';
import Footer from './Footer.jsx';
import { Link } from './router.jsx';
import { publicAssetUrl } from './publicAssetUrl.js';
import PlaceholderPhoto from './PlaceholderPhoto.jsx';
import newspaper1 from './assets/images/theatre/newspaper-1.png';
import { Medal32Icon } from './assets/icons/Medal32Icon.jsx';
import { Close24Icon } from './assets/icons/Close24Icon.jsx';
import theatre1 from './assets/images/theatre/theatre1.jpg';
import theatre2 from './assets/images/theatre/theatre2.jpg';
import theatre3 from './assets/images/theatre/theatre3.jpg';
import theatre4 from './assets/images/theatre/theatre4.jpg';
import theatre5 from './assets/images/theatre/theatre5.jpg';
import theatre6 from './assets/images/theatre/theatre6.jpg';
import theatre7 from './assets/images/theatre/theatre7.jpg';
import theatre8 from './assets/images/theatre/theatre8.jpg';
import theatre9 from './assets/images/theatre/theatre9.jpg';
import theatre10 from './assets/images/theatre/theatre10.jpg';
import theatre11 from './assets/images/theatre/theatre11.jpg';
import theatre12 from './assets/images/theatre/theatre12.jpg';
import theatre13 from './assets/images/theatre/theatre13.jpg';
import theatre14 from './assets/images/theatre/theatre14.jpg';
import theatre15 from './assets/images/theatre/theatre15.jpg';
import pervyeShagiPdf from './assets/images/theatre/Первые шаги Народного театра в Сунтаре (1961-1976 гг.).pdf';

const STAGES = [
  { id: 'researcher', title: 'Время исследователя', photo: theatre4 },
  { id: 'building', title: 'Время здания', photo: theatre5 },
  {
    id: 'people',
    title: 'Время людей',
    photo: theatre6,
    cta: 'Открыть презентацию',
    ctaHref: publicAssetUrl(`/documents/theatre/${encodeURIComponent('Народный театр')}.pdf`),
    tinted: true,
  },
];

const GALLERY_TABS = [
  {
    id: 'newspapers',
    label: 'Газетные статьи',
    photos: [
      { label: 'Народнай театр коллективыгар аймныылаах үлэни баҕарабыт', src: theatre7 },
      { label: 'Народнай театры үөрүүлээхтик аһыы, 2', src: theatre8 },
      { label: 'Народнай театры үөрүүлээхтик аһыы, 3', src: theatre9 },
      { label: 'Сунтаардааҕы народнай театр айар коллективыгар', src: theatre10 },
    ],
  },
  {
    id: 'photochronicle',
    label: 'Фотохроника',
    photos: [
      { label: 'Сунтаарга народнай театр маҥнайгы хардыылара', src: theatre11 },
      { label: 'Сунтаарга народнай театр маҥнайгы хардыылара', src: theatre12 },
      { label: 'Сунтаарга народнай театр маҥнайгы хардыылара', src: theatre13 },
      { label: 'Сунтаарга народнай театр маҥнайгы хардыылара', src: theatre14 },
    ],
  },
];

const AWARD_DETAILS = {
  title: 'Материал-победитель Республиканского конкурса архивных документов',
  paragraphs: [
    'Заведующий муниципального архива Сунтарского района Яковлев А.Е. неоднократно принимал участие в республиканском конкурсе архивных документов, проводимом Комитетом государственной архивной службы и Департаментом архивной службы Республики Саха (Якутия). Согласно Положения данного Конкурса, победителями становятся муниципальные архивы, представившие лучшие документальные экспозиции, исторические исследования и подборки материалов.',
    'В 2009 году Яковлев А.Е. принял участие в конкурсе с работой «Первые шаги Сунтарского народного театра (1961-1976 гг). Сборник документов». Скрупулезно собрал из архивных источников документы, отражающие историю создания и становления Сунтарского народного театра, где каждый документ – это свидетельство исторических событий, отражение человеческих судеб и наше культурное наследство. Эта работа стала победителем в данном конкурсе в 2012 году.',
  ],
};

function DetailsModal({ open, onClose }) {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (open) {
      const id = requestAnimationFrame(() => setVisible(true));
      return () => cancelAnimationFrame(id);
    }
    setVisible(false);
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <>
      <div
        className={`sources-modal__backdrop ${visible ? 'sources-modal__backdrop--open' : ''}`}
        onClick={onClose}
      />
      <div
        className={`sources-modal ${visible ? 'sources-modal--open' : ''}`}
        role="dialog"
        aria-label={AWARD_DETAILS.title}>
        <button className="sources-modal__close" onClick={onClose} aria-label="Закрыть">
          <Close24Icon />
        </button>
        <h3 className="sources-modal__title">{AWARD_DETAILS.title}</h3>
        <div className="sources-modal__body">
          {AWARD_DETAILS.paragraphs.map((p, i) => (
            <p key={i}>{p}</p>
          ))}
        </div>
      </div>
    </>
  );
}

export default function TheatrePage() {
  const [activeTab, setActiveTab] = useState(GALLERY_TABS[0].id);
  const [lightboxPhoto, setLightboxPhoto] = useState(null);
  const [detailsOpen, setDetailsOpen] = useState(false);
  const activePhotos = GALLERY_TABS.find((t) => t.id === activeTab).photos;

  return (
    <div className="page">
      <Header theme="onLight" />

      <main className="theatre-page">
        {/* ============ HERO ============ */}
        <section className="theatre-hero">
          <div className="theatre-hero__bg" />
          <div className="bio-breadcrumbs theatre-hero__crumbs">
            <Link to="/">Главная</Link>
            <span>/</span>
            <Link to="/legacy">Наследие краеведа</Link>
            <span>/</span>
            <Link to="/institutions">Учреждения и организации района</Link>
            <span>/</span>
            <span>Народный театр в Сунтаре</span>
          </div>
          <div className="theatre-hero__inner">
            <div className="theatre-hero__text">
              <h1 className="theatre-hero__title">Народный театр в Сунтаре</h1>

              <div className="theatre-badge">
                <span className="theatre-badge__icon" aria-hidden="true">
                  <Medal32Icon />
                </span>
                <div className="theatre-badge__text">
                  <p>
                    «Республиканский конкурс архивных документов»
                    <br />
                    Материал-победитель{' '}
                  </p>
                  <button
                    type="button"
                    className="theatre-badge__more"
                    onClick={() => setDetailsOpen(true)}>
                    Подробнее
                  </button>
                </div>
              </div>
            </div>
          </div>

          <div className="theatre-hero__collage">
            <div className="theatre-photo-card theatre-photo-card--2">
              <img src={theatre2} />
            </div>
            <div className="theatre-photo-card theatre-photo-card--3">
              <img src={theatre3} />
            </div>
            <div className="theatre-photo-card theatre-photo-card--1">
              <img src={theatre1} />
            </div>
          </div>
        </section>

        {/* ============ СКВОЗЬ ВРЕМЯ И АРХИВЫ ============ */}
        <section className="theatre-stages">
          <h2 className="theatre-section-title theatre-section-title--center">
            Сквозь время и архивы
          </h2>
          <p className="theatre-stages__lead">
            Раскрываем пласты истории народного театра Сунтарского улуса глазами его исследователя –
            А.Е. Яковлева
          </p>

          <div className="theatre-stages__row">
            {STAGES.map((s) => (
              <div key={s.id} className="theatre-stage-card">
                <div className="theatre-stage-card__text">
                  <h3 className="theatre-stage-card__title">{s.title}</h3>
                  {s.cta && (
                    <a
                      href={s.ctaHref}
                      className="theatre-stage-card__cta"
                      target="_blank"
                      rel="noreferrer">
                      {s.cta}
                    </a>
                  )}
                </div>

                <img src={s.photo} />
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
              <img src={theatre15} />
            </div>
            <div className="theatre-collection__text">
              <h3 className="theatre-collection__title">
                «Первые шаги Народного театра в Сунтаре (1961 – 1976 гг.)»
              </h3>
              <span className="theatre-collection__year">2011 г.</span>
              <p className="theatre-collection__desc">
                Сборник документов о первых годах Сунтарского народного театра (1961–1976 гг.),
                составленный А.Е. Яковлевым, А.В. Антоновой, И.Н. Сивцевой и Л.П. Степановой
              </p>
              <a
                href={pervyeShagiPdf}
                className="theatre-collection__cta"
                target="_blank"
                rel="noreferrer">
                Открыть
              </a>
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
            <Close24Icon />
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

      {/* ============ МОДАЛКА: подробнее о награде ============ */}
      <DetailsModal open={detailsOpen} onClose={() => setDetailsOpen(false)} />
    </div>
  );
}
