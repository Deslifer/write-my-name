import Header from './Header.jsx';
import Footer from './Footer.jsx';
import { Link } from './router.jsx';
import PlaceholderPhoto from './PlaceholderPhoto.jsx';
import { BOOKS, AUTHORSHIP_TYPES } from './data/books.js';

const META_LABELS = {
  authorshipType: 'Тип авторства',
  place: 'Место издания',
  year: 'Год издания',
  pages: 'Количество страниц',
  publisher: 'Издательство',
  udk: 'УДК',
  bbk: 'ББК',
};

export default function PublicationDetailPage({ id }) {
  const book = BOOKS.find((b) => b.id === id);

  if (!book) {
    return (
      <div className="page">
        <Header theme="onLight" />
        <main className="pub-detail pub-detail--missing">
          <p>Такой публикации не нашлось.</p>
          <Link to="/publications" className="btn">
            К списку публикаций
          </Link>
        </main>
        <Footer />
      </div>
    );
  }

  const typeLabel = AUTHORSHIP_TYPES.find((t) => t.id === book.authorshipType)?.label;

  const metaRows = [
    { label: META_LABELS.authorshipType, value: typeLabel },
    { label: META_LABELS.place, value: book.place },
    { label: META_LABELS.year, value: book.year },
    { label: META_LABELS.pages, value: book.pages ? `${book.pages}` : book.pagesNote },
    { label: META_LABELS.publisher, value: book.publisher },
    { label: META_LABELS.udk, value: book.udk },
    { label: META_LABELS.bbk, value: book.bbk },
  ].filter((r) => r.value);

  const series = book.seriesId ? BOOKS.filter((b) => b.seriesId === book.seriesId) : [];

  return (
    <div className="page">
      <Header theme="onLight" />

      <main className="pub-detail">
        <div className="bio-breadcrumbs">
          <Link to="/publications">Публикаторская деятельность</Link>
          <span>/</span>
          <span>{book.title}</span>
        </div>

        <div className="pub-detail__top">
          <div className="pub-detail__cover">
            {book.cover ? <img src={book.cover} alt={book.title} /> : <PlaceholderPhoto label={book.title} />}
          </div>

          <div className="pub-detail__info">
            <h1 className="pub-detail__title">{book.title}</h1>
            <p className="pub-detail__authors">{book.authors}</p>

            {book.externalUrl && (
              <a href={book.externalUrl} target="_blank" rel="noreferrer" className="btn pub-detail__open">
                Открыть книгу ↗
              </a>
            )}

            {book.description && <p className="pub-detail__desc">{book.description}</p>}

            {metaRows.length > 0 && (
              <div className="pub-detail__meta">
                {metaRows.map((r) => (
                  <div className="pub-detail__meta-row" key={r.label}>
                    <span className="pub-detail__meta-label">{r.label}:</span>
                    <span className="pub-detail__meta-value">{r.value}</span>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        {series.length > 1 && (
          <div className="pub-series">
            <h2 className="pub-series__title">Все публикации серии</h2>
            <div className="pub-series__grid">
              {series.map((b) => (
                <Link to={`/publications/${b.id}`} className="pub-series__item" key={b.id}>
                  {b.cover ? <img src={b.cover} alt={b.title} /> : <PlaceholderPhoto label={b.title} />}
                </Link>
              ))}
            </div>
          </div>
        )}
      </main>

      <Footer />
    </div>
  );
}
