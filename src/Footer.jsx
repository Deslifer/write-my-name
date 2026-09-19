import { Link } from './router.jsx';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer__top">
        <div className="footer__brand">
          <p className="footer__logo">НАПИШИТЕ ИМЯ МОЕ...</p>
          <p className="footer__tag">Сайт памяти Яковлева А.Е.</p>
        </div>
        <div className="footer__columns">
          <div className="footer__col">
            <p className="footer__col-title">О Яковлеве</p>
            <Link to="/biography">Биография</Link>
            <Link to="/scientists">Ученые о Яковлеве А.Е.</Link>
            <Link to="/awards">Награды Яковлева А.Е.</Link>
          </div>
          <div className="footer__col">
            <p className="footer__col-title">Наследие</p>
            <Link to="/legacy">Наследие краеведа</Link>
            <Link to="/geographer-historian">Географ-историк</Link>
            <Link to="/demographer">Исследователь-демограф</Link>
            <Link to="/building-teams">Выстраивая команды</Link>
          </div>
          <div className="footer__col">
            <Link className="footer__col-title" to="/municipal-symbols">
              Символы Сунтара
            </Link>
            <Link className="footer__col-title" to="/atlas">
              Атлас
            </Link>
            <Link className="footer__col-title" to="/publications">
              Публикаторская (издательская) деятельность
            </Link>
            <Link className="footer__col-title" to="/gallery">
              История жизни через фотографии
            </Link>
          </div>
        </div>
      </div>
      <div className="footer__line" />
      <div className="footer__bottom">
        <span>© 2026</span>
        <span>Разработано KolyaCo</span>
      </div>
    </footer>
  );
}
