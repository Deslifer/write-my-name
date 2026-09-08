import { useState, useEffect } from 'react';
import Header from './Header.jsx';
import Footer from './Footer.jsx';
import { Link } from './router.jsx';
import legacy1 from './assets/images/legacy/legacy1.jpg';
import legacy2 from './assets/images/legacy/legacy2.jpg';
import legacy3 from './assets/images/legacy/legacy3.jpg';
import legacy4 from './assets/images/legacy/legacy4.jpg';
import legacy5 from './assets/images/legacy/legacy5.jpg';
import legacy6 from './assets/images/legacy/legacy6.jpg';
import legacy7 from './assets/images/legacy/legacy7.jpg';
import legacy8 from './assets/images/legacy/legacy8.jpg';
import legacy9 from './assets/images/legacy/legacy9.jpg';
import legacy10 from './assets/images/legacy/legacy10.jpg';
import legacy11 from './assets/images/legacy/legacy11.jpg';

const QUOTE = '«Путь, прерванный слишком рано, но навсегда вписанный в летопись края»';

const INTRO_PARAGRAPHS = [
  'Яковлев А.Е. скрупулёзно изучал историю родного района. Явления, события и факты, происходившие в разные периоды истории, судьбы людей, их труд и повседневная жизнь, вся совокупность деятельности органов местного самоуправления, учреждений и организаций, наслегов муниципалитета была в зоне интересов краеведа. Для него прошлое родного края было живым организмом со своей судьбой, своими героями и историями.',
  'Каждый раз работы краеведа разные. Это — архивные выписки и справки, подборка газетных статей по разным темам, есть работы, сделанные на заказ по поиску информации об установлении даты создания отдельных предприятий, уточнения фактов биографий отдельных исторических личностей, есть статьи, нацеленные на поиск истины, если есть противоречивая информация.',
  'Отличительная черта работ Аркадия Егоровича — его желание докопаться до истины, доказательность с привлечением исторических источников и архивных данных, научной литературы. За каждой из этих работ — увлечённый труд человека, любившего свой родной край и желающего создать полную картину истории родного района. Все они являются духовным наследием Яковлева А.Е., которое вызовет интерес у каждого, кто интересуется прошлым и настоящим своего родного края.',
  'Благодарим автора за этот бесценный дар и бережно сохраняем его наследие для всех, кому дорога история родного места и дорога память о человеке.',
];

// Каждая карточка — тематический коллаж из фото-заглушек поверх общей
// плашки. Геометрия (позиция/поворот/размер) взята из макета и подобрана
// под конкретную композицию, поэтому она зашита в компонент, а не в JSON —
// но сами подписи-заглушки (label) легко заменить на реальные <img>.
const TOPICS = [
  {
    id: 'events',
    title: 'Ключевые события в истории района',
    to: '/key-events',
    photos: [
      { image: legacy2, w: 157, h: 220, left: 112.17, top: 33.71, rot: 0.96 },
      { image: legacy1, w: 101, h: 153, left: 53.88, top: 116.98, rot: -2.37 },
    ],
  },
  {
    id: 'institutions',
    title: 'Учреждения и организации района',
    to: '/institutions',
    photos: [
      { image: legacy3, w: 198, h: 129, left: 32, top: 38.16, rot: -5.28 },
      { image: legacy4, w: 196, h: 131, left: 88.71, top: 144, rot: 2.06 },
    ],
  },
  {
    id: 'church',
    title: 'История православной церкви',
    to: '/legacy/church-history',
    photos: [
      {
        image: legacy5,
        w: 150.24,
        h: 240,
        left: 31,
        top: 30,
        rot: -6.73,
        radius: 3.16,
      },
      {
        image: legacy6,
        w: 225.54,
        h: 135.76,
        left: 61,
        top: 87,
        rot: -1.37,
        radius: 3.16,
      },
    ],
  },
  {
    id: 'memory-thread',
    title: 'Времен связующая нить. Да возродится имя сие',
    to: '/legacy/time-thread',
    tall: true,
    photos: [
      {
        image: legacy7,
        w: 115.03,
        h: 152.97,
        left: 171.26,
        top: 52.74,
        rot: 3.94,
        radius: 6.32,
      },
      { image: legacy9, w: 122.56, h: 190.05, left: 26, top: 34, rot: -4, radius: 6.32 },
      { image: legacy8, w: 139, h: 164, left: 92, top: 128, rot: 0, radius: '50%' },
    ],
  },
  {
    id: 'education',
    title: 'История образования, школ',
    to: '/legacy/education-history',
    photos: [
      { image: legacy11, w: 182.14, h: 121.1, left: 97, top: 34, rot: 2.96, radius: 6.32 },
      { image: legacy10, w: 152, h: 167, left: 35, top: 107, rot: -3.49, radius: 6.32 },
    ],
  },
];

function TopicCollage({ photos }) {
  return (
    <div className="legacy-card__collage">
      {photos.map((p, i) => (
        <div
          key={i}
          className="legacy-card__photo"
          style={{
            width: p.w,
            height: p.h,
            left: p.left,
            top: p.top,
            transform: `rotate(${p.rot}deg)`,
            borderRadius: p.radius === '50%' ? '50%' : `${p.radius ?? 8}px`,
          }}>
          <img src={p.image} />
        </div>
      ))}
    </div>
  );
}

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
          <h2 className="legacy-modal__title">{QUOTE}</h2>
          {INTRO_PARAGRAPHS.map((p, i) => (
            <p key={i} className="legacy-modal__p">
              {p}
            </p>
          ))}
        </div>
        <div className="legacy-modal__fade" />
      </div>
    </>
  );
}

export default function LegacyPage() {
  const [modalOpen, setModalOpen] = useState(false);

  return (
    <div className="page">
      <Header theme="onLight" />

      <main className="legacy-page">
        <div className="legacy-page__inner">
          <div className="bio-breadcrumbs bio-breadcrumbs--center">
            <Link to="/">Наследие</Link>
            <span>/</span>
            <span>Наследие краеведа</span>
          </div>

          <div className="legacy-page__head">
            <h1 className="awards-page__title">Наследие краеведа</h1>
            <div className="legacy-page__intro">
              <p className="legacy-page__intro-text">
                <strong>{QUOTE}</strong> {INTRO_PARAGRAPHS[0]}
              </p>
              <button className="legacy-page__more-btn" onClick={() => setModalOpen(true)}>
                Читать полностью
              </button>
            </div>
          </div>

          <div className="legacy-grid">
            {TOPICS.map((t) => {
              const CardTag = t.to ? Link : 'article';
              const cardProps = t.to ? { to: t.to } : {};
              return (
                <CardTag
                  className={`legacy-card ${t.tall ? 'legacy-card--tall' : ''}`}
                  key={t.id}
                  {...cardProps}>
                  <TopicCollage photos={t.photos} />
                  <h3 className="legacy-card__title">{t.title}</h3>
                </CardTag>
              );
            })}
          </div>
        </div>
      </main>

      <ReadMoreModal open={modalOpen} onClose={() => setModalOpen(false)} />

      <Footer />
    </div>
  );
}
