import Header from './Header.jsx';
import Footer from './Footer.jsx';
import { Link } from './router.jsx';

const CARDS = [
  { id: 'archive', title: 'Архив', to: '/institutions/archive', photo: 'Архив' },
  { id: 'library', title: 'Библиотеки', to: '/institutions/library', photo: 'Библиотеки' },
  {
    id: 'tub-house',
    title: 'Илимнирский туберкулезный детский дом',
    to: '/institutions/tuberculosis-house',
    photo: 'Илимнирский тубдетдом',
  },
  {
    id: 'ispolkom',
    title: 'Исполком Сунтарского райсовета 1959 г',
    to: '/institutions/ispolkom-1959',
    photo: 'Исполком 1959',
  },
  {
    id: 'health',
    title: 'Медпункты. Здравоохранение',
    to: '/institutions/health',
    photo: 'Медпункты',
  },
  { id: 'museum', title: 'Музеи', to: '/institutions/museums', photo: 'Музеи' },
  { id: 'post', title: 'Почта', to: '/institutions/post', photo: 'Почта' },
  {
    id: 'agriculture',
    title: 'Сельское хозяйство и ветеринария 1908-1925 гг',
    to: '/institutions/agriculture',
    photo: 'Сельское хозяйство',
  },
  {
    id: 'sport',
    title: 'Спортивные соревнования',
    to: '/institutions/sport',
    photo: 'Спорт',
  },
  {
    id: 'culture',
    title: 'Учреждения культуры в Хочинском улусе 1925-1961 гг',
    to: '/institutions/culture',
    photo: 'Учреждения культуры',
  },
  { id: 'theatre', title: 'Народный театр', to: '/institutions/theatre', photo: 'Народный театр' },
  {
    id: 'law',
    title: 'Правоохранительные органы',
    to: '/institutions/law-enforcement',
    photo: 'Правоохранительные органы',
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
                    <span>{c.photo}</span>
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
