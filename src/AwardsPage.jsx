import Header from './Header.jsx';
import Footer from './Footer.jsx';
import { Link } from './router.jsx';
import AwardIcon from './icons.jsx';
import { AWARDS } from './data/awards.js';

function AwardCategory({ category }) {
  return (
    <article className="award-card">
      <div className="award-card__head">
        <h2 className="award-card__title">{category.title}</h2>
        {category.description && <p className="award-card__desc">{category.description}</p>}
      </div>
      <div className="award-card__list">
        {category.items.map((item, i) => (
          <div className="award-item" key={i}>
            <div className="award-item__icon">
              <AwardIcon name={item.icon} />
            </div>
            <div className="award-item__body">
              {item.year && <span className="award-item__year">{item.year}</span>}
              <p className="award-item__text">{item.text}</p>
            </div>
          </div>
        ))}
      </div>
    </article>
  );
}

export default function AwardsPage() {
  return (
    <div className="page">
      <Header theme="onLight" />

      <main className="awards-page">
        <div className="awards-page__inner">
          <div className="awards-page__head">
            <div className="bio-breadcrumbs bio-breadcrumbs--center">
              <Link to="/">О Яковлеве</Link>
              <span>/</span>
              <span>Награды Яковлева А.Е.</span>
            </div>
            <h1 className="awards-page__title">Награды Яковлева А.Е.</h1>
            <p className="awards-page__subtitle">
              Память о нём — не в списках наград, но за каждой наградой часы и годы кропотливого
              труда, его радости и печали, его открытия и труды, как дар, который остается с нами
              навсегда…
            </p>
          </div>

          <div className="awards-list">
            {AWARDS.map((category) => (
              <AwardCategory category={category} key={category.id} />
            ))}
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
