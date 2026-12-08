import { useState, useEffect, useCallback, useRef } from 'react';
import Header from './Header.jsx';
import Footer from './Footer.jsx';
import { Link } from './router.jsx';
import ALBUMS from './data/albums.generated.json';
import { publicAssetUrl } from './publicAssetUrl.js';
import { ArrowRight24Icon } from './assets/icons/ArrowRight24Icon.jsx';
import { ArrowLeft24Icon } from './assets/icons/ArrowLeft24Icon.jsx';
import { Document32Icon } from './assets/icons/Document32Icon.jsx';

const EXIT_MS = 550;

// Wrap any integer (negative or huge) into a valid photos[] index.
const wrap = (n, count) => ((n % count) + count) % count;

// Each slide is keyed by its permanent position in the photos array (not by
// its current role). That's what makes the animation work: when you go to
// the next photo, the slide that WAS "next" keeps its DOM identity and just
// gets re-styled as "current" (grows + slides to the middle), and the slide
// that WAS "current" keeps its identity too and becomes "prev" (shrinks +
// slides aside). Same node, new styles → the browser animates the change
// instead of just swapping images.
//
// A slide that mounts fresh as "prev" or "next" (the new edge photo that
// appears after a click) starts one step further out and invisible, then on
// the next frame animates in to its resting peek position — the mirror
// image of how ExitingSlide animates out. A slide never re-plays this once
// it has entered: the effect below only runs once, on mount, so later role
// changes (prev → current, etc.) are handled purely by the CSS transition
// reacting to the className change, same as before.
function Slide({ photo, role, onClick }) {
  const [entered, setEntered] = useState(role === 'current');

  useEffect(() => {
    if (role === 'current') return;
    const id = requestAnimationFrame(() => setEntered(true));
    return () => cancelAnimationFrame(id);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <div
      className={`album-slide album-slide--${role} ${entered ? '' : 'album-slide--entering'}`}
      onClick={role !== 'current' ? onClick : undefined}>
      <div className="album-slide__frame">
        <img src={publicAssetUrl(photo.src)} alt={photo.caption || ''} className="album-slide__img" />
      </div>
    </div>
  );
}

// The photo that falls out of the 3-slide window (two clicks back) used to
// just vanish. This renders it for one more transition, sliding further out
// + fading to 0 from wherever it already was, instead of popping out of
// existence.
function ExitingSlide({ photo, side }) {
  const [gone, setGone] = useState(false);

  useEffect(() => {
    const id = requestAnimationFrame(() => setGone(true));
    return () => cancelAnimationFrame(id);
  }, []);

  return (
    <div
      className={`album-slide album-slide--exit-${side} ${gone ? 'album-slide--exit-active' : ''}`}>
      <div className="album-slide__frame">
        <img src={publicAssetUrl(photo.src)} alt="" className="album-slide__img" />
      </div>
    </div>
  );
}

export default function AlbumPage({ slug, breadcrumb }) {
  const album = ALBUMS.find((a) => a.slug === slug);
  const count = album?.photos.length || 0;

  // `virtual` is a plain, never-wrapped integer that only ever moves ±1 per
  // click — think of it as your position along an endless filmstrip. Which
  // *photo* is shown is `wrap(virtual, count)`, but prev/current/next are
  // always virtual-1/virtual/virtual+1. Because those three numbers are
  // never equal to each other, a slide can never be asked to jump straight
  // from the "prev" role to the "next" role (which is what caused the
  // jarring cross-stage teleport with 3 or fewer photos) — with few photos
  // the same picture can legitimately appear in two slots at once, exactly
  // like a real infinite carousel.
  const [virtual, setVirtual] = useState(0);
  const [exiting, setExiting] = useState([]); // [{ id, photo, side }]
  const timersRef = useRef([]);

  useEffect(() => () => timersRef.current.forEach(clearTimeout), []);

  const goPrev = useCallback(() => {
    if (count < 2) return;
    const droppedVirtual = virtual + 1; // current "next" is about to fall out, on the right
    const id = `${droppedVirtual}-${Date.now()}`;
    setExiting((ex) => [
      ...ex,
      { id, photo: album.photos[wrap(droppedVirtual, count)], side: 'next' },
    ]);
    timersRef.current.push(
      setTimeout(() => setExiting((ex) => ex.filter((e) => e.id !== id)), EXIT_MS),
    );
    setVirtual((v) => v - 1);
  }, [count, virtual, album]);

  const goNext = useCallback(() => {
    if (count < 2) return;
    const droppedVirtual = virtual - 1; // current "prev" is about to fall out, on the left
    const id = `${droppedVirtual}-${Date.now()}`;
    setExiting((ex) => [
      ...ex,
      { id, photo: album.photos[wrap(droppedVirtual, count)], side: 'prev' },
    ]);
    timersRef.current.push(
      setTimeout(() => setExiting((ex) => ex.filter((e) => e.id !== id)), EXIT_MS),
    );
    setVirtual((v) => v + 1);
  }, [count, virtual, album]);

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'ArrowLeft') goPrev();
      if (e.key === 'ArrowRight') goNext();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [goPrev, goNext]);

  if (!album) {
    return (
      <div className="page">
        <Header theme="onLight" />
        <main className="album-page album-page--missing">
          <p>Такого альбома не нашлось.</p>
          <Link to="/gallery" className="btn">
            К списку альбомов
          </Link>
        </main>
        <Footer />
      </div>
    );
  }

  const current = album.photos[wrap(virtual, count)];

  return (
    <div className="page page--dark-album">
      <Header theme="onDark" />

      <main className="album-page">
        <div className="bio-breadcrumbs bio-breadcrumbs--center bio-breadcrumbs--onDark">
          {(
            breadcrumb || [
              { label: 'Главная', to: '/' },
              { label: 'История жизни через фотографии', to: '/gallery' },
            ]
          ).flatMap((item) => [
            <Link key={item.to} to={item.to}>
              {item.label}
            </Link>,
            <span key={item.to + '-sep'}>/</span>,
          ])}
          <span>{album.title}</span>
        </div>

        <h1 className="album-page__title">{album.title}</h1>

        {album.documents?.length > 0 && (
          <div className="album-page__documents">
            {album.documents.map((doc) => (
              <a
                key={doc.src}
                href={publicAssetUrl(doc.src)}
                target="_blank"
                rel="noopener noreferrer"
                className="album-page__document">
                <span className="album-page__document-left">
                  <span className="album-page__document-icon">
                    <Document32Icon />
                  </span>
                  <span className="album-page__document-label">{doc.label}</span>
                </span>
                <span className="album-page__document-download">
                  <ArrowRight24Icon />
                </span>
              </a>
            ))}
          </div>
        )}

        <div className="album-stage">
          {exiting.map((e) => (
            <ExitingSlide key={e.id} photo={e.photo} side={e.side} />
          ))}
          {count > 1 && (
            <Slide
              key={virtual - 1}
              photo={album.photos[wrap(virtual - 1, count)]}
              role="prev"
              onClick={goPrev}
            />
          )}
          <Slide key={virtual} photo={current} role="current" />
          {count > 1 && (
            <Slide
              key={virtual + 1}
              photo={album.photos[wrap(virtual + 1, count)]}
              role="next"
              onClick={goNext}
            />
          )}
        </div>

        {current.caption && <p className="album-page__caption">{current.caption}</p>}

        {count > 1 && (
          <div className="album-page__nav">
            <button
              className="round-btn round-btn--dark"
              onClick={goPrev}
              aria-label="Предыдущее фото">
              <ArrowLeft24Icon />
            </button>
            <button
              className="round-btn round-btn--dark"
              onClick={goNext}
              aria-label="Следующее фото">
              <ArrowRight24Icon />
            </button>
          </div>
        )}
      </main>

      <Footer />
    </div>
  );
}
