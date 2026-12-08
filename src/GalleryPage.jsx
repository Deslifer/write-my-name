import Header from './Header.jsx';
import Footer from './Footer.jsx';
import { Link } from './router.jsx';
import ALBUMS from './data/albums.generated.json';
import { publicAssetUrl } from './publicAssetUrl.js';

function AlbumCard({ album }) {
  return (
    <Link to={`/gallery/${album.slug}`} className="album-card">
      <h2 className="album-card__title">{album.title}</h2>
      <div className="album-card__stack">
        {album.stack.map((src, i) => (
          <img key={src} src={publicAssetUrl(src)} alt="" className={`album-card__photo album-card__photo--${i}`} />
        ))}
      </div>
    </Link>
  );
}

export default function GalleryPage() {
  const albums = ALBUMS.filter((album) => !album.hidden);

  return (
    <div className="page">
      <Header theme="onLight" />

      <main className="gallery-page">
        <div className="gallery-page__inner">
          <div className="bio-breadcrumbs bio-breadcrumbs--center">
            <Link to="/">Главная</Link>
            <span>/</span>
            <span>История жизни через фотографии</span>
          </div>
          <h1 className="awards-page__title">История жизни через фотографии</h1>

          {albums.length === 0 ? (
            <p className="gallery-page__empty">
              Альбомов пока нет — добавьте папку с фото в <code>public/albums/</code>.
            </p>
          ) : (
            <div className="gallery-grid">
              {albums.map((album) => (
                <AlbumCard album={album} key={album.id} />
              ))}
            </div>
          )}
        </div>
      </main>

      <Footer />
    </div>
  );
}
