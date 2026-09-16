import { useState, useEffect } from 'react';
import Header from './Header.jsx';
import Footer from './Footer.jsx';
import { Link } from './router.jsx';
import PlaceholderPhoto from './PlaceholderPhoto.jsx';
import institutionsBg from './assets/images/institutionArticles/background.jpg';
import timeThreadBg from './assets/images/time-thread/background.jpg';

function ContentBlock({ block }) {
  if (block.type === 'image') {
    return (
      <div className="person-detail__figure">
        {block.src ? (
          <img className="person-detail__figure-img" src={block.src} alt={block.label || block.caption || ''} />
        ) : (
          <div className="person-detail__figure-card">
            <PlaceholderPhoto label={block.label} />
          </div>
        )}
        {block.caption && <p className="person-detail__figure-caption">{block.caption}</p>}
      </div>
    );
  }
  // Полноширинная картинка без белой рамки-карточки и тени — используется,
  // когда в макете это просто прямая иллюстрация в потоке текста (660x623 у
  // "Краеведов"), а не фото-цитата в карточке (как у Бүлүүйүскэя).
  if (block.type === 'image-full') {
    return block.src ? (
      <img className="person-detail__figure-full" src={block.src} alt={block.label || ''} />
    ) : (
      <div className="person-detail__figure-full person-detail__figure-full--placeholder">
        <PlaceholderPhoto label={block.label} />
      </div>
    );
  }
  // Выделенная цитата — блок с собственным фоном, отделяющий важный
  // итоговый текст (например, обращение автора) от обычного потока
  // абзацев.
  if (block.type === 'quote') {
    return (
      <div className="person-detail__quote" id={block.id}>
        {block.paragraphs?.map((p, i) => (
          <p key={i} className="person-detail__quote-text">
            {p}
          </p>
        ))}
        {block.byline && <p className="person-detail__quote-byline">{block.byline}</p>}
      </div>
    );
  }
  // Карточка-вложение — ссылка на скачиваемый файл (например, краткая
  // библиография отдельным документом). Реального файла у нас нет, поэтому
  // кнопка скачивания статична — просто повторяет вид макета.
  if (block.type === 'attachment') {
    return (
      <div className="person-detail__attachment" id={block.id}>
        <div className="person-detail__attachment-left">
          <span className="person-detail__attachment-icon" aria-hidden="true">
            📄
          </span>
          <span className="person-detail__attachment-label">{block.label}</span>
        </div>
        <span className="person-detail__attachment-download" aria-hidden="true">
          ⬇
        </span>
      </div>
    );
  }
  // Обычная текстовая секция.
  return (
    <div className="person-detail__section" id={block.id}>
      {block.title && <h2 className="person-detail__section-title">{block.title}</h2>}
      {block.images?.map((img, i) =>
        img.src ? (
          <img
            key={i}
            className={`article-image ${img.wide ? 'article-image--wide' : ''}`}
            src={img.src}
            alt={img.label || ''}
          />
        ) : (
          <div key={i} className={`article-image article-image--placeholder ${img.wide ? 'article-image--wide' : ''}`}>
            <PlaceholderPhoto label={img.label} />
          </div>
        ),
      )}
      {block.paragraphs?.map((p, i) => (
        <p key={i} className="bio-text__p person-detail__p">
          {p}
        </p>
      ))}
      {block.byline && <p className="article-section__byline">{block.byline}</p>}
      {block.source && <p className="article-section__source">{block.source}</p>}
    </div>
  );
}

export default function ArticlePage(props) {
  const { breadcrumbs, name, role, dates, heroPhoto, heroPhotoSrc, blocks, toc = false } = props;

  // Разные разделы, использующие ArticlePage, получают разный декоративный
  // фон в геро — какой именно, определяем по breadcrumbs (у каждой статьи
  // они уже однозначно указывают на "Учреждения и организации района" или
  // "Времен связующая нить"), а не по отдельному пропу, который пришлось
  // бы проставлять в каждом файле данных.
  const isTimeThread = breadcrumbs.some((b) => b.to?.startsWith('/legacy/time-thread'));
  const heroBg = isTimeThread ? timeThreadBg : institutionsBg;

  const tocBlocks = blocks
    .filter((b) => b.type !== 'image' && b.type !== 'image-full')
    .map((b) => (b.type === 'attachment' ? { ...b, title: b.label } : b))
    .filter((b) => b.title);

  const [activeId, setActiveId] = useState(tocBlocks[0]?.id);

  useEffect(() => {
    if (!toc) return;
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActiveId(entry.target.id);
        });
      },
      { rootMargin: '-15% 0px -70% 0px' },
    );
    tocBlocks.forEach((b) => {
      const el = document.getElementById(b.id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [toc]);

  const scrollToSection = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const content = (
    <div className="person-detail__body">
      {blocks.map((b, i) => (
        <ContentBlock key={b.id || i} block={b} />
      ))}
    </div>
  );

  return (
    <div className="page">
      <Header theme="onLight" />

      <main className="person-detail">
        <section className="person-detail__hero">
          <div className="person-detail__hero-bg">
            <img src={heroBg} alt="" />
          </div>

          <div className="person-detail__hero-inner">
            <div className="bio-breadcrumbs">
              {breadcrumbs.map((b, i) => (
                <span key={i} className="article-breadcrumb-item">
                  {i > 0 && <span className="article-breadcrumb-sep">/</span>}
                  {b.to ? <Link to={b.to}>{b.label}</Link> : <span>{b.label}</span>}
                </span>
              ))}
            </div>
            <div className="person-detail__hero-text">
              {dates && <p className="person-detail__dates">{dates}</p>}
              <h1 className="person-detail__name">{name}</h1>
              {role && <p className="person-detail__role">{role}</p>}
            </div>
          </div>
          {(heroPhotoSrc || heroPhoto) && (
            <div className="person-detail__hero-photo">
              {heroPhotoSrc ? (
                <img src={heroPhotoSrc} alt={heroPhoto || name} />
              ) : (
                <PlaceholderPhoto label={heroPhoto} />
              )}
            </div>
          )}
        </section>

        {toc ? (
          <div className="person-detail__layout">
            <aside className="article-toc" aria-label="Содержание">
              <h2 className="article-toc__title">Содержание</h2>
              <ol className="article-toc__list">
                {tocBlocks.map((b, i) => (
                  <li key={b.id}>
                    <button
                      type="button"
                      className={`article-toc__link ${activeId === b.id ? 'article-toc__link--active' : ''}`}
                      onClick={() => scrollToSection(b.id)}>
                      <span className="article-toc__num">{i + 1}.</span>
                      <span>{b.title}</span>
                    </button>
                  </li>
                ))}
              </ol>
            </aside>
            {content}
          </div>
        ) : (
          content
        )}
      </main>

      <Footer />
    </div>
  );
}
