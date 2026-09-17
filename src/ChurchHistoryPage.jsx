import Header from './Header.jsx';
import Footer from './Footer.jsx';
import { Link } from './router.jsx';
import {
  ARCHIVE_MATERIALS,
  CHRONICLE_CARDS,
  GEOGRAPHY_TABLES,
  PARISHES,
  ARCHIVAL_CARDS,
  PERSONALIA,
} from './data/churchHistory.js';
// Замените на реальный файл — просто положите его в
// src/assets/images/church-history/ и поправьте путь ниже.
import heroBg from './assets/images/church-history/hero-bg.jpg';
import parishesPhoto from './assets/images/church-history/parishes-photo.jpg';
import { Document32Icon } from './assets/icons/Document32Icon.jsx';
import { ArrowRight24Icon } from './assets/icons/ArrowRight24Icon.jsx';

// Строка-ссылка на документ: иконка + название + стрелка, с разделителем
// снизу — используется и в панели "Историко-архивные материалы", и в
// "Персоналии", и внутри карточек приходов.
function DocRow({ title, href }) {
  const inner = (
    <>
      <span className="church-row__icon">
        <Document32Icon />
      </span>
      <span className="church-row__title">{title}</span>
      <span className="church-row__arrow">
        <ArrowRight24Icon />
      </span>
    </>
  );
  return href ? (
    <a href={href} className="church-row" target="_blank" rel="noreferrer">
      {inner}
    </a>
  ) : (
    <div className="church-row church-row--static">{inner}</div>
  );
}

// Панель "название слева / список документов справа" — паттерн секций
// "Историко-архивные материалы" и "Персоналии".
function DocPanel({ title, items }) {
  return (
    <section className="church-panel">
      <h2 className="church-panel__title">{title}</h2>
      <div className="church-panel__list">
        {items.map((it, i) => (
          <DocRow key={i} title={it.title} href={it.href} />
        ))}
      </div>
    </section>
  );
}

// Карточка-плитка с мелкой подписью-категорией сверху и названием по
// центру — паттерн секций "Хроника и летописи церквей" и "Архивные и
// метрические материалы".
function TopicCard({ kicker, title, href }) {
  const inner = (
    <>
      <span className="church-card__kicker">{kicker}</span>
      <p className="church-card__title">{title}</p>
    </>
  );
  return href ? (
    <a href={href} className="church-card" target="_blank" rel="noreferrer">
      {inner}
    </a>
  ) : (
    <div className="church-card">{inner}</div>
  );
}

export default function ChurchHistoryPage() {
  return (
    <div className="page">
      <Header theme="onLight" />

      <main className="church-history">
        <section className="church-hero" style={{ backgroundImage: `url(${heroBg})` }}>
          <div className="bio-breadcrumbs bio-breadcrumbs--center">
            <Link to="/">Главная</Link>
            <span>/</span>
            <Link to="/legacy">Наследие краеведа</Link>
            <span>/</span>
            <span>История православной церкви</span>
          </div>
          <h1 className="church-hero__title">История православной церкви</h1>
          <p className="church-hero__subtitle">
            Архив документов по истории православия, культуре и демографии Сунтарского и Вилюйского
            улусов. Материалы собраны Яковлевым А.Е. на основе фондов Якутской епархии
          </p>
        </section>

        <div className="church-history__inner">
          <DocPanel
            title="Историко-архивные материалы Якутской епархии"
            items={ARCHIVE_MATERIALS}
          />

          <section className="church-section">
            <h2 className="church-section__title">Хроника и летописи церквей</h2>
            <div className="church-grid">
              {CHRONICLE_CARDS.map((c, i) => (
                <TopicCard key={i} {...c} />
              ))}
            </div>
          </section>

          <section className="church-geo">
            <h2 className="church-geo__title">География благочиния (Храмы и Часовни)</h2>
            <div className="church-geo__body">
              <div className="church-geo__tables">
                {GEOGRAPHY_TABLES.map((t, i) => {
                  const inner = (
                    <>
                      <span className="church-card__kicker">Таблица</span>
                      <p className="church-card__title">{t.title}</p>
                    </>
                  );
                  return t.href ? (
                    <a
                      href={t.href}
                      className="church-table-card"
                      key={i}
                      target="_blank"
                      rel="noreferrer">
                      {inner}
                    </a>
                  ) : (
                    <div className="church-table-card" key={i}>
                      {inner}
                    </div>
                  );
                })}
              </div>

              <div className="church-parishes">
                <div className="church-parishes__photo">
                  <img src={parishesPhoto} alt="Храм" />
                </div>
                <div className="church-parishes__list">
                  {PARISHES.map((p, i) => (
                    <div className="church-parish" key={i}>
                      <h3 className="church-parish__name">{p.name}</h3>
                      <div className="church-panel__list">
                        {p.items.map((it, j) => (
                          <DocRow key={j} title={it.title} href={it.href} />
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </section>

          <section className="church-section">
            <h2 className="church-section__title">Архивные и метрические материалы</h2>
            <div className="church-grid">
              {ARCHIVAL_CARDS.map((c, i) => (
                <TopicCard key={i} {...c} />
              ))}
            </div>
          </section>

          <DocPanel title="Персоналии" items={PERSONALIA} />
        </div>
      </main>

      <Footer />
    </div>
  );
}
