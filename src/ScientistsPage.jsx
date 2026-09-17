import Header from './Header.jsx';
import Footer from './Footer.jsx';
import { Link } from './router.jsx';
import { SCIENTISTS } from './data/scientists.js';

function ScientistCard({ s }) {
  return (
    <article className="scientist-card">
      <div className="scientist-card__top">
        <span className="scientist-card__year">{s.year}</span>
        <h3 className="scientist-card__title">{s.cardTitle}</h3>
      </div>
      <div className="scientist-card__person">
        <div className="scientist-card__avatar">
          {s.avatar ? <img src={s.avatar} alt={s.name} /> : <span>{s.name[0]}</span>}
        </div>
        <div className="scientist-card__info">
          <p className="scientist-card__name">{s.name}</p>
          <p className="scientist-card__role">{s.role}</p>
        </div>
      </div>
      <Link to={`/scientists/${s.slug}`} className="btn scientist-card__btn">
        Читать
      </Link>
    </article>
  );
}

export default function ScientistsPage() {
  return (
    <div className="page">
      <Header theme="onLight" />

      <main className="scientists-page">
        <div className="scientists-page__inner">
          <div className="bio-breadcrumbs bio-breadcrumbs--center">
            <Link to="/">Главная</Link>
            <span>/</span>
            <span>Ученые о Яковлеве А.Е.</span>
          </div>

          <div className="scientists-page__head">
            <h1 className="awards-page__title">Ученые о Яковлеве А.Е.</h1>
            <p className="awards-page__subtitle">
              Он не имел учёных званий, но был
              <br />
              исследователем, собиравшим знания о родном
              <br />
              крае с той тщательностью и добросовестностью,
              <br />
              которые и есть суть науки
            </p>
          </div>

          <div className="scientists-grid">
            {SCIENTISTS.map((s) => (
              <ScientistCard s={s} key={s.slug} />
            ))}
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
