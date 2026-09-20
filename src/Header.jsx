import { useRef, useState } from 'react';
import { Link } from './router.jsx';

const NAV_ITEMS = [
  {
    label: 'О Яковлеве',
    to: '/',
    submenu: [
      { label: 'Биография', to: '/biography' },
      { label: 'Ученые о Яковлеве А.Е.', to: '/scientists' },
      { label: 'Награды Яковлева А.Е.', to: '/awards' },
    ],
  },
  {
    label: 'Труды и исследования',
    to: '/',
    submenu: [
      { label: 'Наследие краеведа', to: '/legacy' },
      { label: 'Географ-историк', to: '/geographer-historian' },
      { label: 'Исследователь-демограф', to: '/demographer' },
    ],
  },
  {
    label: 'Общественный вклад',
    to: '/',
    submenu: [
      { label: 'Выстраивая команды', to: '/building-teams' },
      { label: 'Символы Сунтара', to: '/municipal-symbols' },
    ],
  },
  { label: 'Интерактивный атлас', to: '/atlas' },
  { label: 'Публикаторская (издательская) деятельность', to: '/publications' },
  { label: 'История жизни через фотографии', to: '/gallery' },
];

const Chevron = ({ open }) => (
  <svg
    width="12"
    height="12"
    viewBox="0 0 12 12"
    fill="none"
    aria-hidden="true"
    style={{ transform: open ? 'rotate(180deg)' : 'none', transition: 'transform 0.2s ease' }}>
    <path
      d="M3 4.5L6 7.5L9 4.5"
      stroke="currentColor"
      strokeWidth="1.4"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

const BurgerIcon = ({ open }) => (
  <svg width="22" height="22" viewBox="0 0 22 22" fill="none" aria-hidden="true">
    {open ? (
      <path
        d="M5 5L17 17M17 5L5 17"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
    ) : (
      <path
        d="M3 6H19M3 11H19M3 16H19"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
    )}
  </svg>
);

// theme="onImage"  -> white text, sits absolutely over a photo (home hero)
// theme="onLight"  -> dark text, sits in normal flow on the cream background (atlas page etc.)
// Header never sticks to the viewport on scroll — it's a normal (or, on the
// hero, absolutely-positioned-but-not-fixed) part of the page flow.
export default function Header({ theme = 'onImage' }) {
  const [openMenu, setOpenMenu] = useState(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const closeTimer = useRef(null);
  const openedAt = useRef(0);

  const openWithLabel = (label) => {
    if (closeTimer.current) clearTimeout(closeTimer.current);
    openedAt.current = Date.now();
    setOpenMenu(label);
  };
  const scheduleClose = () => {
    closeTimer.current = setTimeout(() => setOpenMenu(null), 120);
  };

  const activeItem = NAV_ITEMS.find((item) => item.label === openMenu);

  const handleTriggerClick = (label) => {
    const now = Date.now();
    if (openMenu === label && now - openedAt.current > 300) {
      // a deliberate second tap/click on an already-open trigger closes it
      setOpenMenu(null);
      return;
    }
    if (closeTimer.current) clearTimeout(closeTimer.current);
    openedAt.current = now;
    setOpenMenu(label);
  };

  return (
    <header className={`header header--${theme}`} onMouseLeave={scheduleClose}>
      <Link to="/" className="header__logo">
        НАПИШИТЕ ИМЯ МОЕ...
      </Link>
      <nav className="header__nav">
        {NAV_ITEMS.map((item) => (
          <div
            className="header__nav-wrap"
            key={item.label}
            onMouseEnter={() => (item.submenu ? openWithLabel(item.label) : setOpenMenu(null))}>
            {item.submenu ? (
              <button
                type="button"
                className={`header__nav-item ${openMenu === item.label ? 'header__nav-item--active' : ''}`}
                onClick={() => handleTriggerClick(item.label)}
                aria-expanded={openMenu === item.label}>
                {item.label}
                <Chevron open={openMenu === item.label} />
              </button>
            ) : (
              <Link className="header__nav-item" to={item.to}>
                {item.label}
              </Link>
            )}
            <span className="header__nav-underline" />
          </div>
        ))}
      </nav>

      <button
        type="button"
        className="header__burger"
        aria-label={mobileOpen ? 'Закрыть меню' : 'Открыть меню'}
        aria-expanded={mobileOpen}
        onClick={() => setMobileOpen((o) => !o)}>
        <BurgerIcon open={mobileOpen} />
      </button>

      {mobileOpen && (
        <div className="header__mobile-panel">
          {NAV_ITEMS.map((item) =>
            item.submenu ? (
              <div className="header__mobile-group" key={item.label}>
                <span className="header__mobile-heading">{item.label}</span>
                {item.submenu.map((sub) => (
                  <Link
                    key={sub.label}
                    to={sub.to}
                    className="header__mobile-link"
                    onClick={() => setMobileOpen(false)}>
                    {sub.label}
                  </Link>
                ))}
              </div>
            ) : (
              <Link
                key={item.label}
                to={item.to}
                className="header__mobile-link header__mobile-link--top"
                onClick={() => setMobileOpen(false)}>
                {item.label}
              </Link>
            ),
          )}
        </div>
      )}

      {activeItem && (
        <div
          className="header__dropdown"
          onMouseEnter={() => openWithLabel(activeItem.label)}
          onMouseLeave={scheduleClose}>
          <div className="header__dropdown-col">
            {activeItem.submenu.map((sub) => (
              <Link
                key={sub.label}
                to={sub.to}
                className="header__dropdown-link"
                onClick={() => setOpenMenu(null)}>
                {sub.label}
              </Link>
            ))}
          </div>
        </div>
      )}
    </header>
  );
}
