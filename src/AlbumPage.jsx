import { useState, useEffect, useCallback } from 'react'
import Header from './Header.jsx'
import Footer from './Footer.jsx'
import { Link } from './router.jsx'
import ALBUMS from './data/albums.generated.json'

const ArrowLeft = () => (
  <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true">
    <path d="M12.5 4.5L6 10l6.5 5.5" stroke="#2C2822" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
)
const ArrowRight = () => (
  <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true">
    <path d="M7.5 4.5L14 10l-6.5 5.5" stroke="#2C2822" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
)

export default function AlbumPage({ slug }) {
  const album = ALBUMS.find((a) => a.slug === slug)
  const [index, setIndex] = useState(0)

  const count = album?.photos.length || 0
  const goPrev = useCallback(() => setIndex((i) => (i - 1 + count) % count), [count])
  const goNext = useCallback(() => setIndex((i) => (i + 1) % count), [count])

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'ArrowLeft') goPrev()
      if (e.key === 'ArrowRight') goNext()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [goPrev, goNext])

  if (!album) {
    return (
      <div className="page">
        <Header theme="onLight" />
        <main className="album-page album-page--missing">
          <p>Такого альбома не нашлось.</p>
          <Link to="/gallery" className="btn">К списку альбомов</Link>
        </main>
        <Footer />
      </div>
    )
  }

  const prevPhoto = album.photos[(index - 1 + count) % count]
  const nextPhoto = album.photos[(index + 1) % count]
  const current = album.photos[index]

  return (
    <div className="page page--dark-album">
      <Header theme="onLight" />

      <main className="album-page">
        <div className="bio-breadcrumbs bio-breadcrumbs--center bio-breadcrumbs--onDark">
          <Link to="/">О Яковлеве</Link>
          <span>/</span>
          <Link to="/gallery">История жизни через фотографии</Link>
          <span>/</span>
          <span>{album.title}</span>
        </div>

        <h1 className="album-page__title">{album.title}</h1>

        <div className="album-carousel">
          {count > 2 && (
            <button className="album-carousel__peek" onClick={goPrev} aria-label="Предыдущее фото">
              <img src={prevPhoto.src} alt="" />
            </button>
          )}

          <div className="album-carousel__main">
            <img src={current.src} alt={current.caption || album.title} />
          </div>

          {count > 1 && (
            <button className="album-carousel__peek" onClick={goNext} aria-label="Следующее фото">
              <img src={nextPhoto.src} alt="" />
            </button>
          )}
        </div>

        {current.caption && <p className="album-page__caption">{current.caption}</p>}

        {count > 1 && (
          <div className="album-page__nav">
            <button className="round-btn round-btn--dark" onClick={goPrev} aria-label="Предыдущее фото">
              <ArrowLeft />
            </button>
            <button className="round-btn round-btn--dark" onClick={goNext} aria-label="Следующее фото">
              <ArrowRight />
            </button>
          </div>
        )}
      </main>

      <Footer />
    </div>
  )
}
