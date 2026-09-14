import Header from './Header.jsx';
import Footer from './Footer.jsx';
import { Link } from './router.jsx';
import institutions1 from './assets/images/institutions/institutions1.jpg';
import institutions7 from './assets/images/institutions/institutions7.jpg';
import institutions8 from './assets/images/institutions/institutions8.jpg';
import institutions9 from './assets/images/institutions/institutions9.jpg';
import institutions11 from './assets/images/institutions/institutions11.jpg';

const CARDS = [
  { id: 'archive', title: 'Архив', to: '/institutions/archive', photo: institutions1 },
  { id: 'library', title: 'Библиотеки', to: '/institutions/library' },
  {
    id: 'tub-house',
    title: 'Илимнирский туберкулезный детский дом',
    to: '/institutions/tuberculosis-house',
  },
  {
    id: 'ispolkom',
    title: 'Исполком Сунтарского райсовета 1959 г',
    to: '/institutions/ispolkom-1959',
  },
  {
    id: 'health',
    title: 'Медпункты. Здравоохранение',
    to: '/institutions/health',
  },
  { id: 'museum', title: 'Музеи', to: '/institutions/museums' },
  { id: 'post', title: 'Почта', to: '/institutions/post', photo: institutions7 },
  {
    id: 'agriculture',
    title: 'Сельское хозяйство и ветеринария 1908-1925 гг',
    to: '/institutions/agriculture',
    photo: institutions8,
  },
  {
    id: 'sport',
    title: 'Спортивные соревнования',
    to: '/institutions/sport',
    photo: institutions9,
  },
  {
    id: 'culture',
    title: 'Учреждения культуры в Хочинском улусе 1925-1961 гг',
    to: '/institutions/culture',
  },
  { id: 'theatre', title: 'Народный театр', to: '/institutions/theatre', photo: institutions11 },

  {
    id: 'law',
    title: 'Правоохранительные органы',
    to: '/institutions/law-enforcement',
  },
];

export default function InstitutionsPage() {
  return (
    <div className="page">
      <Header theme="onLight" />

      <main className="institutions-page">
        <div className="institutions-page__inner">
          <div className="bio-breadcrumbs bio-breadcrumbs--center">
            <Link to="/legacy">Наследие</Link>
            <span>/</span>
            <Link to="/legacy">Наследие краеведа</Link>
            <span>/</span>
            <span>Учреждения и организации района</span>
          </div>

          <h1 className="awards-page__title">Учреждения и организации района</h1>

          <div className="institutions-grid">
            {CARDS.map((c) => {
              const Tag = c.to ? Link : 'article';
              const props = c.to ? { to: c.to } : {};
              return (
                <Tag className="institution-card" key={c.id} {...props}>
                  <div className="institution-card__photo">
                    {c.photo ? <img src={c.photo} /> : <span></span>}
                  </div>
                  <div className="institution-card__scrim" />
                  <h3 className="institution-card__title">{c.title}</h3>
                </Tag>
              );
            })}
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
