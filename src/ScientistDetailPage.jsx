import Header from './Header.jsx';
import Footer from './Footer.jsx';
import { Link } from './router.jsx';
import PlaceholderPhoto from './PlaceholderPhoto.jsx';
import SCIENTISTS from './data/scientists.json';

function ContentBlock({ block }) {
  if (block.type === 'h4') return <h2 className="scientist-detail__h4">{block.text}</h2>;
  if (block.type === 'list') {
    return (
      <ul className="scientist-detail__list">
        {block.items.map((item, i) => (
          <li key={i}>{item}</li>
        ))}
      </ul>
    );
  }
  return <p className="scientist-detail__p">{block.text}</p>;
}

export default function ScientistDetailPage({ slug }) {
  const s = SCIENTISTS.find((x) => x.slug === slug);

  if (!s) {
    return (
      <div className="page">
        <Header theme="onLight" />
        <main className="scientist-detail scientist-detail--missing">
          <p>Такой страницы учёного не нашлось.</p>
          <Link to="/scientists" className="btn">
            К списку учёных
          </Link>
        </main>
        <Footer />
      </div>
    );
  }

  return (
    <div className="page">
      <Header theme="onLight" />

      <main className="scientist-detail">
        <div className="bio-breadcrumbs bio-breadcrumbs--center">
          <Link to="/">О Яковлеве</Link>
          <span>/</span>
          <Link to="/scientists">Воспоминания ученых</Link>
          <span>/</span>
          <span>{s.cardTitle.toUpperCase()}</span>
        </div>

        <div className="scientist-detail__inner">
          <div className="scientist-detail__head">
            <h1 className="scientist-detail__title">{s.cardTitle}</h1>
            <div className="scientist-detail__author">
              <p className="scientist-detail__name">{s.name}</p>
              <p className="scientist-detail__role">{s.role}</p>
            </div>
            <span className="scientist-detail__year">{s.year} г.</span>
          </div>

          <div className="scientist-detail__photo">
            {s.detail.photo ? (
              <img src={s.detail.photo} alt={s.name} />
            ) : (
              <PlaceholderPhoto label={s.detail.photoCaption} />
            )}
          </div>

          <div className="scientist-detail__content">
            {s.detail.blocks.map((block, i) => (
              <ContentBlock block={block} key={i} />
            ))}
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
