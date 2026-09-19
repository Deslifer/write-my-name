import Header from './Header.jsx';
import Footer from './Footer.jsx';
import { Link } from './router.jsx';
import {
  FLAG_DOCUMENT,
  DEN_SUNTARA_DOCUMENT,
  SUNTAAR_TERILIITE_DOCUMENT,
  REGISTRY_DOCUMENTS,
} from './data/municipalSymbols.js';
import { Document32Icon } from './assets/icons/Document32Icon.jsx';
import { ArrowRight24Icon } from './assets/icons/ArrowRight24Icon.jsx';
import heroBg from './assets/images/municipal-symbols/heroBG.jpg';
// Замените на реальные файлы — просто положите их в
// src/assets/images/municipal-symbols/ с этими же именами (1.jpg..6.jpg).
import photo0 from './assets/images/municipal-symbols/0.jpg';
import photo1 from './assets/images/municipal-symbols/1.jpg';
import photo2 from './assets/images/municipal-symbols/2.jpg';
import flagPhoto from './assets/images/municipal-symbols/3.jpg';
import denSuntara1 from './assets/images/municipal-symbols/4.jpg';
import denSuntara2 from './assets/images/municipal-symbols/5.jpg';
import denSuntara3 from './assets/images/municipal-symbols/6.jpg';
import newspaperPhoto from './assets/images/municipal-symbols/newspaper-1917.jpg';

const PHOTO_CREDIT =
  'Фотографии со дня Сунтарского района (2017-2022 гг). Предоставлены авторами фотографий Григорьевой Л.И., Ивановой А.Г., Лидочен С.Н. для мемориальной выставки памяти Яковлева А.Е. (2024 г.)';

function DocRow({ title, href }) {
  return (
    <a href={href} className="symbols-row" target="_blank" rel="noreferrer">
      <span className="symbols-row__icon">
        <Document32Icon />
      </span>
      <span className="symbols-row__title">{title}</span>
      <span className="symbols-row__arrow">
        <ArrowRight24Icon />
      </span>
    </a>
  );
}

export default function MunicipalSymbolsPage() {
  return (
    <div className="page">
      <Header theme="onLight" />

      <main className="symbols-page">
        <section className="symbols-hero">
          <div className="symbols-hero__bg" style={{ backgroundImage: `url(${heroBg})` }} />
          <div className="symbols-hero__text">
            <div className="bio-breadcrumbs">
              <Link to="/">Главная</Link>
              <span>/</span>
              <span>Символы Сунтара</span>
            </div>
            <h1 className="symbols-hero__title">Символы Сунтара</h1>
            <p className="symbols-hero__desc">
              Есть краеведы и историки, которые возвращают своей малой родине её историю, вместе с
              ней формируют историческую память народа и рождают новые поводы для гражданской
              общности своих сограждан. Аркадию Егоровичу удалось обнаружить первое письменное
              упоминание об улусе, датированное 21 сентября 1801 годом. Эта находка стала
              фундаментом для важного решения. По предложению краеведа Яковлева А.Е. этот день был
              официально объявлен Днём Сунтарского района. С 2017 года эта дата является новой
              официальной датой района новейшего времени. Это – результат многолетних изысканий,
              скрупулёзной работы в архивных фондах и свидетельство исследовательского таланта и
              гражданской доблести Аркадия Егоровича. День Сунтарского района — событие, ставшее
              возможным лишь благодаря настойчивости и преданности исследователя своему делу.
            </p>
            <p className="symbols-hero__credit">{PHOTO_CREDIT}</p>
          </div>
          <div className="symbols-hero__collage">
            <div className="symbols-photo-card symbols-photo-card--0">
              <img src={photo0} alt="" />
            </div>
            <div className="symbols-photo-card symbols-photo-card--1">
              <img src={photo1} alt="" />
            </div>
            <div className="symbols-photo-card symbols-photo-card--2">
              <img src={photo2} alt="" />
            </div>
          </div>
        </section>

        <div className="symbols-page__inner">
          <section className="symbols-section">
            <h2 className="symbols-section__title">
              Работа Яковлева А.Е. в геральдических комиссиях по составлению флага улуса
            </h2>
            <div className="symbols-flag-card">
              <div className="symbols-flag-card__photo">
                <img src={flagPhoto} alt="Флаг Сунтарского улуса" />
              </div>
              <div className="symbols-flag-card__body">
                <p className="symbols-flag-card__text">
                  История и описание флага: первый вариант (2010), ныне действующий (2012),
                  символика цветов и элементов (Аар багах, сэргэ)
                </p>
                <div className="symbols-flag-card__doc">
                  <DocRow title={FLAG_DOCUMENT.title} href={FLAG_DOCUMENT.href} />
                </div>
              </div>
            </div>
          </section>

          <section className="symbols-section">
            <h2 className="symbols-section__title">Сунтаар улууhун тэриллиитэ</h2>
            <div className="symbols-flag-card">
              <div className="symbols-news-card__photo">
                <img src={newspaperPhoto} alt="Сунтаар улууhун тэриллиитэ" />
              </div>
              <div className="symbols-flag-card__body">
                <p className="symbols-flag-card__text">
                  Материал, подготовленный ко Дню Сунтарского улуса А.Е. Яковлевым в 2017 году.
                  Материал взят из личного архива Яковлева А.Е. для сайта «Напиши имя мое…».
                  Опубликован на сайте{' '}
                  <a href="https://sunlibrary.ru" target="_blank" rel="noreferrer">
                    https://sunlibrary.ru
                  </a>
                </p>
                <div className="symbols-flag-card__doc">
                  <DocRow
                    title={SUNTAAR_TERILIITE_DOCUMENT.title}
                    href={SUNTAAR_TERILIITE_DOCUMENT.href}
                  />
                </div>
              </div>
            </div>
          </section>

          <section className="symbols-section">
            <div className="symbols-day__head">
              <h2 className="symbols-section__title">День Сунтарского улуса</h2>
              <Link to="/municipal-symbols/album" className="btn">
                Открыть галерею
              </Link>
            </div>
            <div className="symbols-day__photos">
              <div className="symbols-day__photo">
                <img src={denSuntara1} alt="" />
              </div>
              <div className="symbols-day__photo">
                <img src={denSuntara2} alt="" />
              </div>
              <div className="symbols-day__photo">
                <img src={denSuntara3} alt="" />
              </div>
            </div>
            <DocRow title={DEN_SUNTARA_DOCUMENT.title} href={DEN_SUNTARA_DOCUMENT.href} />
          </section>

          <section className="symbols-panel">
            <h2 className="symbols-panel__title">
              Cобранная и систематизированная информация о руководителях - головах, старостах и
              князьях улуса
            </h2>
            <div className="symbols-panel__list">
              {REGISTRY_DOCUMENTS.map((d, i) => (
                <DocRow key={i} title={d.title} href={d.href} />
              ))}
            </div>
          </section>
        </div>
      </main>

      <Footer />
    </div>
  );
}
