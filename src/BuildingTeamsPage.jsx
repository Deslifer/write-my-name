import { Fragment, useState, useEffect } from 'react';
import Header from './Header.jsx';
import Footer from './Footer.jsx';
import { Link } from './router.jsx';
import { Close24Icon } from './assets/icons/Close24Icon.jsx';
import {
  INTRO_TEXT,
  TEACHER_PANEL,
  ACHIEVEMENTS,
  SUPERVISION_CARDS,
  MEMORY,
  MUSEUM,
  ARCHIVE,
  LIBRARY,
  LOCAL_HISTORY,
  EPILOGUE,
} from './data/buildingTeams.js';
import { Document32Icon } from './assets/icons/Document32Icon.jsx';
import { ArrowRight24Icon } from './assets/icons/ArrowRight24Icon.jsx';
import { Presentation32Icon } from './assets/icons/Presentation32Icon.jsx';
import { Picture24Icon } from './assets/icons/Picture24Icon.jsx';

// Замените на реальные файлы — просто положите их в
// src/assets/images/building-teams/ с этими именами.
import teacherPhoto from './assets/images/building-teams/building-teams1.jpg';
//import memoryPhoto from './assets/images/building-teams/memory.jpg';
import museumPhoto from './assets/images/building-teams/building-teams3.jpg';
import archivePhoto from './assets/images/building-teams/building-teams4.jpg';
import keeperPhoto from './assets/images/building-teams/building-teams5.jpg';
import chirikovaPhoto from './assets/images/building-teams/chirikova.jpg';
import ivanovaPhoto from './assets/images/building-teams/ivanova.jpg';
import groupPhoto from './assets/images/building-teams/group_photo.jpg';

const memoryPhoto = null;
const LIBRARY_PHOTOS = { chirikova: chirikovaPhoto, ivanova: ivanovaPhoto };
const LOCAL_HISTORY_PHOTOS = { groupPhoto: groupPhoto };

const ICONS = { document: Document32Icon, image: Picture24Icon, presentation: Presentation32Icon };

function DocRow({ title, desc, href, icon = 'document' }) {
  const Icon = ICONS[icon] || Document32Icon;
  const inner = (
    <>
      <span className="team-row__icon">
        <Icon />
      </span>
      <span className="team-row__body">
        <span className="team-row__title">{title}</span>
        {desc && <span className="team-row__desc">{desc}</span>}
      </span>
      <span className="team-row__arrow">
        <ArrowRight24Icon />
      </span>
    </>
  );
  return href ? (
    <a href={href} className="team-row" target="_blank" rel="noreferrer">
      {inner}
    </a>
  ) : (
    <div className="team-row team-row--static">{inner}</div>
  );
}

function DocPanel({ title, items, className = '' }) {
  return (
    <section className={`team-panel ${className}`}>
      <h2 className="team-panel__title">{title}</h2>
      <div className="team-panel__list">
        {items.map((it, i) => (
          <DocRow key={i} title={it.title} href={it.href} icon={it.icon} />
        ))}
      </div>
    </section>
  );
}

// Карточка "документ на скачивание/просмотр": если передан href — рендерится
// ссылкой, которая открывает файл в новой вкладке (или запускает скачивание,
// если браузер не умеет показывать такой тип файла инлайн — например .docx).
// Без href ведёт себя как раньше — просто некликабельный блок.
function Attachment({ label, href, className = '' }) {
  const inner = (
    <>
      <span className="team-sup-attachment__icon">
        <Document32Icon />
      </span>
      <span className="team-sup-attachment__label">{label}</span>
      <span className="team-sup-attachment__download">
        <ArrowRight24Icon />
      </span>
    </>
  );
  return href ? (
    <a href={href} className={`team-sup-attachment ${className}`} target="_blank" rel="noreferrer">
      {inner}
    </a>
  ) : (
    <div className={`team-sup-attachment ${className}`}>{inner}</div>
  );
}

function IntroModal({ open, onClose }) {
  useEffect(() => {
    if (!open) return;
    const onKey = (e) => e.key === 'Escape' && onClose();
    window.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [open, onClose]);

  return (
    <>
      <div
        className={`legacy-modal__backdrop ${open ? 'legacy-modal__backdrop--open' : ''}`}
        onClick={onClose}
      />
      <div
        className={`legacy-modal ${open ? 'legacy-modal--open' : ''}`}
        role="dialog"
        aria-modal="true">
        <button className="legacy-modal__close" onClick={onClose} aria-label="Закрыть">
          <Close24Icon />
        </button>
        <div className="legacy-modal__scroll">
          <p className="legacy-modal__p">{INTRO_TEXT}</p>
        </div>
        <div className="legacy-modal__fade" />
      </div>
    </>
  );
}

export default function BuildingTeamsPage() {
  const [modalOpen, setModalOpen] = useState(false);
  const shortIntro = INTRO_TEXT.slice(0, 180) + '…';

  return (
    <div className="page">
      <Header theme="onLight" />

      <main className="team-page">
        <section className="team-hero">
          <div className="bio-breadcrumbs bio-breadcrumbs--center">
            <Link to="/">Главная</Link>
            <span>/</span>
            <span>Выстраивая команды</span>
          </div>
          <h1 className="team-hero__title">Выстраивая команды</h1>
          <p className="team-hero__intro">{shortIntro}</p>
          <button type="button" className="team-hero__more" onClick={() => setModalOpen(true)}>
            Читать полностью
          </button>
        </section>

        <div className="team-page__inner">
          <section className="team-section">
            <h2 className="team-section__title">{TEACHER_PANEL.title}</h2>
            <div className="team-teacher-card">
              <div className="team-teacher-card__photo">
                <img src={teacherPhoto} alt={TEACHER_PANEL.title} />
              </div>
              <div className="team-panel__list team-teacher-card__list">
                {TEACHER_PANEL.items.map((it, i) => (
                  <DocRow key={i} title={it.title} desc={it.desc} href={it.href} icon={it.icon} />
                ))}
              </div>
            </div>
          </section>

          <section className="team-section">
            <h2 className="team-section__title">
              Научно-исследовательская деятельность в секциях «История», «Общественные науки»,
              «Филологические науки» движения «Шаг в будущее»
            </h2>
            <h3 className="team-timeline__heading">Достижения учащихся</h3>
            <div className="team-timeline">
              {ACHIEVEMENTS.map((group, gi) => (
                <div className="team-timeline__group" key={gi}>
                  <div className="team-timeline__head">
                    <span className="team-timeline__dot" />
                    <span className="team-timeline__years">{group.years}</span>
                    <span className="team-timeline__spacer" />
                    {group.downloadHref ? (
                      <a
                        href={group.downloadHref}
                        className="team-timeline__download"
                        target="_blank"
                        rel="noreferrer">
                        {group.downloadLabel}
                        <ArrowRight24Icon />
                      </a>
                    ) : (
                      <span className="team-timeline__download">
                        {group.downloadLabel}
                        <ArrowRight24Icon />
                      </span>
                    )}
                  </div>
                  <div className="team-timeline__rows">
                    {group.rows.map((r, ri) => (
                      <div className="team-timeline__row" key={ri}>
                        <span className="team-timeline__name">{r.name}</span>
                        <span className="team-timeline__topic">{r.topic}</span>
                        <span className="team-timeline__award">{r.award}</span>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </section>

          <section className="team-section">
            <h2 className="team-section__title">Научное руководство</h2>
            <div className="team-supervision-grid">
              {SUPERVISION_CARDS.map((c, i) => (
                <article className="team-sup-card" key={i}>
                  <div className="team-sup-card__body">
                    <span className="team-sup-card__name">{c.name}</span>
                    <h3 className="team-sup-card__title">{c.title}</h3>
                    <p className="team-sup-card__desc">{c.desc}</p>
                  </div>
                  <div className="team-sup-card__attachments">
                    {c.attachments.map((a, j) => (
                      <Attachment key={j} label={a.label} href={a.href} />
                    ))}
                  </div>
                </article>
              ))}
            </div>
          </section>

          <section className="team-section">
            <h2 className="team-section__title">Воспоминания ученика</h2>
            <div className="team-memory-card">
              <div className="team-memory-card__body">
                <h3 className="team-memory-card__name">{MEMORY.name}</h3>
                <p className="team-memory-card__desc">{MEMORY.desc}</p>
                <Attachment
                  label={MEMORY.attachmentLabel}
                  href={MEMORY.attachmentHref}
                  className="team-sup-attachment--lg team-memory-card__attachment"
                />
              </div>
            </div>
          </section>

          <section className="team-section">
            <div className="team-museum-row">
              <div className="team-museum-row__text-col">
                <h2 className="team-section__title">
                  Музейное дело. Музей имени С.А.Зверева, школьные музеи
                </h2>
                <p className="team-museum-row__text">{MUSEUM.intro}</p>
              </div>
              <div className="team-museum-row__photo">
                <img src={museumPhoto} alt="Музейное дело" />
              </div>
            </div>

            <div className="team-museum-facts">
              <div className="team-museum-facts__head">
                <h3 className="team-museum-facts__title">{MUSEUM.factsTitle}</h3>
                {MUSEUM.downloadHref ? (
                  <a
                    href={MUSEUM.downloadHref}
                    className="team-museum-facts__download"
                    target="_blank"
                    rel="noreferrer">
                    {MUSEUM.downloadLabel}
                    <ArrowRight24Icon />
                  </a>
                ) : (
                  <span className="team-museum-facts__download">
                    {MUSEUM.downloadLabel}
                    <ArrowRight24Icon />
                  </span>
                )}
              </div>
              <div className="team-stats">
                {MUSEUM.stats.map((s, i) => (
                  <div className="team-stat" key={i}>
                    <span className="team-stat__value">{s.value}</span>
                    <span className="team-stat__label">{s.label}</span>
                  </div>
                ))}
              </div>
            </div>
          </section>

          <section className="team-section">
            <h2 className="team-section__title">Архивное дело. Сунтарский архив.</h2>

            <div className="team-archive-row">
              <div className="team-archive-card">
                <span className="team-archive-card__kicker">{ARCHIVE.kicker}</span>
                <h3 className="team-archive-card__title">{ARCHIVE.title}</h3>
                <p className="team-archive-card__desc">{ARCHIVE.desc}</p>
                <Attachment
                  label={ARCHIVE.attachmentLabel}
                  href={ARCHIVE.attachmentHref}
                  className="team-sup-attachment--lg"
                />
              </div>
              <div className="team-archive-row__photo">
                <img src={archivePhoto} alt="Сунтарский архив" />
              </div>
            </div>

            {/* Хранитель порядка: статья об А.Е. Яковлеве как заведующем
                архивом. Файл лежит в src/data/building-teams/ и
                подключается в data/buildingTeams.js как ARCHIVE.keeper. */}
            {ARCHIVE.keeper && (
              <div className="team-archive-row">
                <div className="team-archive-card">
                  <h3 className="team-archive-card__title">{ARCHIVE.keeper.title}</h3>
                  <p className="team-archive-card__desc">{ARCHIVE.keeper.desc}</p>
                  <Attachment
                    label={ARCHIVE.keeper.attachmentLabel}
                    href={ARCHIVE.keeper.attachmentHref}
                    className="team-sup-attachment--lg"
                  />
                </div>
                <div className="team-archive-row__photo">
                  <img src={keeperPhoto} alt={ARCHIVE.keeper.title} />
                </div>
              </div>
            )}

            <div className="team-panel">
              <div className="team-panel__title-block">
                <span className="team-archive-card__kicker">{ARCHIVE.creativeKicker}</span>
                <h3 className="team-panel__title">{ARCHIVE.creativeTitle}</h3>
                <p className="team-archive-card__desc">{ARCHIVE.creativeDesc}</p>
              </div>
              <div className="team-panel__list">
                {ARCHIVE.creativeItems.map((it, i) => (
                  <DocRow key={i} title={it.title} href={it.href} icon={it.icon} />
                ))}
              </div>
            </div>
          </section>

          <section className="team-section team-section--library">
            <h2 className="team-section__title">{LIBRARY.title}</h2>
            <div className="team-library-card">
              <div className="team-library-text">
                <h3 className="team-library-subtitle">{LIBRARY.subtitle}</h3>
                <p className="team-archive-card__desc">{LIBRARY.desc}</p>
                <Attachment
                  label={LIBRARY.attachmentLabel}
                  href={LIBRARY.attachmentHref}
                  className="team-sup-attachment--lg"
                />
              </div>
              <div className="team-library-people">
                {LIBRARY.people.map((p, i) => (
                  <div className="team-library-person" key={i}>
                    <div className="team-library-person__photo">
                      <img src={LIBRARY_PHOTOS[p.photo]} alt={p.name} />
                    </div>
                    <span className="team-library-person__name">{p.name}</span>
                  </div>
                ))}
              </div>
            </div>
          </section>

          <section className="team-section team-section--library">
            <h2 className="team-section__title">{LOCAL_HISTORY.title}</h2>
            <div className="team-library-card">
              <div className="team-library-text">
                <h3 className="team-library-subtitle">{LOCAL_HISTORY.subtitle}</h3>
                <p className="team-archive-card__desc">{LOCAL_HISTORY.desc}</p>
                <Attachment
                  label={LOCAL_HISTORY.attachmentLabel}
                  href={LOCAL_HISTORY.attachmentHref}
                  className="team-sup-attachment--lg"
                />
              </div>
              <div className="team-library-people">
                {LOCAL_HISTORY.picture.map((p, i) => (
                  <div className="team-library-person" key={i}>
                    <div className="team-local-history-photo__photo">
                      <img src={LOCAL_HISTORY_PHOTOS[p.photo]} alt={p.name} />
                    </div>
                    <span className="team-library-person__name">{p.name}</span>
                  </div>
                ))}
              </div>
            </div>
          </section>

          <section className="team-section">
            <h2 className="team-section__title">{EPILOGUE.title}</h2>
            <div className="person-detail__quote team-epilogue">
              <div className="team-epilogue__columns">
                {EPILOGUE.stanzas.map((lines, i) => (
                  <p key={i} className="person-detail__quote-text team-epilogue__stanza">
                    {lines.map((line, li) => (
                      <Fragment key={li}>
                        {li > 0 && <br />}
                        {line}
                      </Fragment>
                    ))}
                  </p>
                ))}
              </div>
              <p className="person-detail__quote-byline team-epilogue__byline">
                {EPILOGUE.byline}
                <br />
                {EPILOGUE.date}
              </p>
            </div>
          </section>
        </div>
      </main>

      <IntroModal open={modalOpen} onClose={() => setModalOpen(false)} />

      <Footer />
    </div>
  );
}
