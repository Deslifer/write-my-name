import { useState, useEffect } from 'react';
import Header from './Header.jsx';
import Footer from './Footer.jsx';
import { Link } from './router.jsx';
import PlaceholderPhoto from './PlaceholderPhoto.jsx';
import { Close24Icon } from './assets/icons/Close24Icon.jsx';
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

const DEFAULT_BREADCRUMB = [
  { label: 'Главная', to: '/' },
  { label: 'Публикаторская (издательская) деятельность', to: '/publications' },
];

export default function PublicationDetailPage({ id, breadcrumb }) {
  const book = BOOKS.find((b) => b.id === id);
  const [activeIndex, setActiveIndex] = useState(0);
  const [lightboxOpen, setLightboxOpen] = useState(false);

  // При переходе на другую книгу (например, из блока "Все публикации серии")
  // компонент переиспользуется, но выбранная картинка и лайтбокс должны
  // сброситься заново, а не остаться от предыдущей книги.
  useEffect(() => {
    setActiveIndex(0);
    setLightboxOpen(false);
  }, [id]);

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

  // У некоторых книг в архиве по два фото — сама обложка и снимок титульного
  // листа с выходными данными. Если задан только cover — просто одна большая
  // картинка; если есть ещё и images — слева появляется полоска миниатюр,
  // клик по любой из них делает её главной.
  const images =
    book.images && book.images.length > 0 ? book.images : book.cover ? [book.cover] : [];
  const safeIndex = activeIndex < images.length ? activeIndex : 0;
  const mainImage = images[safeIndex] || null;

  return (
    <div className="page">
      <Header theme="onLight" />

      <main className="pub-detail">
        <div className="bio-breadcrumbs">
          {(breadcrumb || DEFAULT_BREADCRUMB).flatMap((item) => [
            <Link key={item.to} to={item.to}>
              {item.label}
            </Link>,
            <span key={item.to + '-sep'}>/</span>,
          ])}
          <span>{book.title}</span>
        </div>

        <div className="pub-detail__top">
          <div className="pub-detail__gallery">
            {images.length > 1 && (
              <div className="pub-detail__thumbs">
                {images.map((src, i) => (
                  <button
                    type="button"
                    key={i}
                    className={`pub-detail__thumb ${i === safeIndex ? 'pub-detail__thumb--active' : ''}`}
                    onClick={() => setActiveIndex(i)}
                    aria-label={`Показать фото ${i + 1}`}
                    aria-current={i === safeIndex}>
                    <img src={src} alt={`${book.title}, фото ${i + 1}`} />
                  </button>
                ))}
              </div>
            )}
            <button
              type="button"
              className="pub-detail__cover"
              onClick={() => mainImage && setLightboxOpen(true)}
              aria-label="Открыть фото в полном размере">
              {mainImage ? (
                <img src={mainImage} alt={book.title} />
              ) : (
                <PlaceholderPhoto label={book.title} />
              )}
            </button>
          </div>

          <div className="pub-detail__info">
            <div className="pub-detail__head">
              <h1 className="pub-detail__title">{book.title}</h1>
              <p className="pub-detail__authors">{book.authors}</p>

              {book.externalUrl && (
                <a
                  href={book.externalUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="btn pub-detail__open">
                  Открыть книгу
                </a>
              )}

              {book.description && <p className="pub-detail__desc">{book.description}</p>}
            </div>

            {metaRows.length > 0 && (
              <>
                <hr className="pub-detail__divider" />
                <div className="pub-detail__meta">
                  {metaRows.map((r) => (
                    <div className="pub-detail__meta-row" key={r.label}>
                      <span className="pub-detail__meta-label">{r.label}:</span>
                      <span className="pub-detail__meta-value">{r.value}</span>
                    </div>
                  ))}
                </div>
              </>
            )}
          </div>
        </div>

        {series.length > 1 && (
          <div className="pub-series">
            <h2 className="pub-series__title">Все публикации серии</h2>
            <div className="pub-series__grid">
              {series.map((b) => (
                <Link to={`/publications/${b.id}`} className="pub-series__item" key={b.id}>
                  {b.cover ? (
                    <img src={b.cover} alt={b.title} />
                  ) : (
                    <PlaceholderPhoto label={b.title} />
                  )}
                </Link>
              ))}
            </div>
          </div>
        )}
      </main>

      {lightboxOpen && mainImage && (
        <div className="theatre-lightbox" onClick={() => setLightboxOpen(false)}>
          <button
            type="button"
            className="theatre-lightbox__close"
            aria-label="Закрыть"
            onClick={() => setLightboxOpen(false)}>
            <Close24Icon />
          </button>
          <div className="theatre-lightbox__frame" onClick={(e) => e.stopPropagation()}>
            <img src={mainImage} alt={book.title} />
          </div>
        </div>
      )}

      <Footer />
    </div>
  );
}
