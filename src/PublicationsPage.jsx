import { useState, useMemo } from 'react';
import Header from './Header.jsx';
import Footer from './Footer.jsx';
import { Link } from './router.jsx';
import { publicAssetUrl } from './publicAssetUrl.js';
import PlaceholderPhoto from './PlaceholderPhoto.jsx';
import { BOOKS, AUTHORSHIP_TYPES, SERIES } from './data/books.js';
import { Document18Icon } from './assets/icons/Document18Icon.jsx';
import { ArrowRight24Icon } from './assets/icons/ArrowRight24Icon.jsx';

// Схлопывает книги одной серии в одну карточку: название серии, диапазон
// годов всех выпусков и их количество — вместо отдельной карточки на
// каждый выпуск. Книги без seriesId остаются как есть.
function toDisplayCards(books) {
  const seen = new Set();
  const cards = [];
  for (const book of books) {
    if (book.seriesId) {
      if (seen.has(book.seriesId)) continue;
      seen.add(book.seriesId);
      const issues = BOOKS.filter((b) => b.seriesId === book.seriesId);
      const series = SERIES.find((s) => s.id === book.seriesId);
      const years = issues.map((b) => b.year).filter(Boolean);
      const yearLabel =
        years.length > 1
          ? `${Math.min(...years)}-${Math.max(...years)}`
          : years[0] || 'год не указан';
      cards.push({
        id: issues[0].id,
        title: series?.title || book.title,
        authors: series?.authors || book.authors,
        cover: issues.find((b) => b.cover)?.cover || null,
        isPlaceholder: issues.every((b) => b.isPlaceholder),
        yearLabel: `${yearLabel} · ${issues.length} выпуска`,
      });
    } else {
      cards.push({ ...book, yearLabel: book.year || 'год не указан' });
    }
  }
  return cards;
}

function BookCard({ book }) {
  return (
    <Link
      to={`/publications/${book.id}`}
      className={`book-card ${book.isPlaceholder ? 'book-card--placeholder' : ''}`}>
      <div className="book-card__cover">
        {book.cover ? (
          <img src={book.cover} alt={book.title} />
        ) : (
          <PlaceholderPhoto label={book.title} />
        )}
      </div>
      <div className="book-card__body">
        <p className="book-card__authors">{book.authors}</p>
        <p className="book-card__title">{book.title}</p>
        <p className="book-card__year">{book.yearLabel}</p>
      </div>
    </Link>
  );
}

function FilterDropdown({ label, options, selected, onToggle, onClear }) {
  const [open, setOpen] = useState(false);
  const count = selected.length;

  return (
    <div className="pub-filter">
      <button type="button" className="pub-filter__btn" onClick={() => setOpen((o) => !o)}>
        {label}
        {count > 0 && <span className="pub-filter__count">{count}</span>}
        <span className="pub-filter__chevron" aria-hidden="true">
          {open ? '▲' : '▼'}
        </span>
      </button>
      {open && (
        <div className="pub-filter__panel">
          {options.map((opt) => (
            <label key={opt.id} className="pub-filter__option">
              <input
                type="checkbox"
                checked={selected.includes(opt.id)}
                onChange={() => onToggle(opt.id)}
              />
              <span>{opt.label}</span>
            </label>
          ))}
          {count > 0 && (
            <button type="button" className="pub-filter__reset" onClick={onClear}>
              Сбросить
            </button>
          )}
        </div>
      )}
    </div>
  );
}

export default function PublicationsPage() {
  const [years, setYears] = useState([]);
  const [types, setTypes] = useState([]);

  const yearOptions = useMemo(() => {
    const set = new Set(BOOKS.map((b) => b.year).filter(Boolean));
    return [...set].sort((a, b) => b - a).map((y) => ({ id: y, label: String(y) }));
  }, []);

  const filtered = useMemo(() => {
    return BOOKS.filter((b) => {
      if (years.length && !years.includes(b.year)) return false;
      if (types.length && !types.includes(b.authorshipType)) return false;
      return true;
    });
  }, [years, types]);

  const toggle = (setFn) => (id) =>
    setFn((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]));

  // Группируем отфильтрованные книги по типу авторства — секции появляются
  // только если в них есть хоть одна книга, прошедшая фильтр.
  const sections = AUTHORSHIP_TYPES.map((t) => ({
    ...t,
    books: filtered.filter((b) => b.authorshipType === t.id),
  })).filter((s) => s.books.length > 0);

  return (
    <div className="page">
      <Header theme="onLight" />

      <main className="pub-page">
        <div className="pub-page__inner">
          <div className="bio-breadcrumbs bio-breadcrumbs--center">
            <Link to="/">Главная</Link>
            <span>/</span>
            <span>Публикации</span>
          </div>
          <h1 className="awards-page__title">Публикации</h1>

          <a
            href={publicAssetUrl(`/documents/publications/${encodeURIComponent('Библиография от Яковлева А.Е.')}.pdf`)}
            className="person-detail__attachment"
            target="_blank"
            rel="noreferrer">
            <div className="person-detail__attachment-left">
              <span className="pub__attachment-icon" aria-hidden="true">
                <Document18Icon />
              </span>
              <span className="person-detail__attachment-label">Библиография от Яковлева А.Е.</span>
            </div>
            <span className="person-detail__attachment-download" aria-hidden="true">
              <ArrowRight24Icon />
            </span>
          </a>

          <div className="pub-filters">
            <FilterDropdown
              label="Год"
              options={yearOptions}
              selected={years}
              onToggle={toggle(setYears)}
              onClear={() => setYears([])}
            />
            <FilterDropdown
              label="Тип авторства Яковлева"
              options={AUTHORSHIP_TYPES}
              selected={types}
              onToggle={toggle(setTypes)}
              onClear={() => setTypes([])}
            />
          </div>

          {sections.length === 0 ? (
            <p className="pub-page__empty">По выбранным фильтрам ничего не нашлось.</p>
          ) : (
            sections.map((section) => (
              <section className="pub-section" key={section.id}>
                <h2 className="pub-section__title">{section.label}</h2>
                <div className="pub-grid">
                  {toDisplayCards(section.books).map((book) => (
                    <BookCard book={book} key={book.id} />
                  ))}
                </div>
              </section>
            ))
          )}
        </div>
      </main>

      <Footer />
    </div>
  );
}
