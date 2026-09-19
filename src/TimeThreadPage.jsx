import { useState } from 'react';
import Header from './Header.jsx';
import Footer from './Footer.jsx';
import { Link } from './router.jsx';
import photo1 from './assets/images/time-thread/1.jpg';
import photo2 from './assets/images/time-thread/2.jpg';
import photo3 from './assets/images/time-thread/3.jpg';
import photo4 from './assets/images/time-thread/4.jpg';
import photo6 from './assets/images/time-thread/6.jpg';
import photo8 from './assets/images/time-thread/8.jpg';
import photo9 from './assets/images/time-thread/9.jpg';
import photo11 from './assets/images/time-thread/11.jpg';
import photo12 from './assets/images/time-thread/12.jpg';
import photo14 from './assets/images/time-thread/14.jpg';
import photo16 from './assets/images/time-thread/16.jpg';
import photo17 from './assets/images/time-thread/17.jpg';
import photo18 from './assets/images/time-thread/18.jpg';
import photo19 from './assets/images/time-thread/19.jpg';
import photo20 from './assets/images/time-thread/20.jpg';
import photo22 from './assets/images/time-thread/22.jpg';

const PEOPLE = [
  {
    id: 'kunde',
    name: 'Алексей Андреевич Иванов – Күндэ',
    role: 'Классик якутской литературы',
    initials: 'АИ',
    to: '/legacy/time-thread/kunde',
    photo: photo1,
  },
  {
    id: 'buluuyuskey',
    name: 'Альберт Семенович Бүлүүйүскэй',
    role: 'Известный якутский поэт и переводчик',
    initials: 'АБ',
    to: '/legacy/time-thread/buluuyuskey',
    photo: photo2,
  },
  {
    id: 'pavlov',
    name: 'Андрей Петрович Павлов',
    role: 'Государственный деятель Якутии',
    initials: 'АП',
    to: '/legacy/time-thread/pavlov',
    photo: photo3,
  },
  {
    id: 'kalachikov',
    name: 'Афанасий Николаевич Калачиков',
    role: 'Советский труженик, ветеран тыла и труда',
    initials: 'АК',
    to: '/legacy/time-thread/kalachikov',
    photo: photo4,
  },
  {
    id: 'merkuryev',
    name: 'Василий Павлович Меркурьев',
    role: 'Член Союза журналистов СССР и России',
    initials: 'ВМ',
    to: '/legacy/time-thread/merkuryev',
  },
  {
    id: 'sementsul',
    name: 'Валерий Ульянович Семенцул',
    role: 'Преподаватель музыки',
    initials: 'ВС',
    to: '/legacy/time-thread/sementsul',
    photo: photo6,
  },
  {
    id: 'mekumyanov',
    name: 'Гаврил Еремеевич Мекумянов',
    role: 'Один из первых ревкомов Сунтарской волости',
    initials: 'ГМ',
    to: '/legacy/time-thread/mekumyanov',
  },
  {
    id: 'tereshkin',
    name: 'Георгий Петрович Терешкин',
    role: 'Кавалер орденов Св. Станислава II степени, Св. Анны III степени и нескольких медалей. Потомственный почетный гражданин',
    initials: 'ГТ',
    to: '/legacy/time-thread/tereshkin',
    photo: photo8,
  },
  {
    id: 'popov-gy',
    name: 'Георгий Яковлевич Попов',
    role: 'Священнослужитель Олёкминской церкви, составитель «Сокращённого катихизиса»',
    initials: 'ГП',
    to: '/legacy/time-thread/popov-georgy',
    photo: photo9,
  },
  {
    id: 'popov-gm',
    name: 'Григорий Мисаилович Попов',
    role: 'Представитель династии дореволюционных священников',
    initials: 'ГП',
    to: '/legacy/time-thread/popov-grigory',
  },
  {
    id: 'sivtsev',
    name: 'Дмитрий Дмитриевич Сивцев',
    role: 'Учитель Сунтарского училища, губернский секретарь',
    initials: 'ДС',
    to: '/legacy/time-thread/sivtsev',
    photo: photo11,
  },
  {
    id: 'petrov-ek',
    name: 'Егор Константинович Петров',
    role: 'Снайпер',
    initials: 'ЕП',
    to: '/legacy/time-thread/petrov',
    photo: photo12,
  },
  {
    id: 'kryzhanovsky',
    name: 'Крыжановские на общественных должностях',
    role: 'Династия, представители которой внесли значительный вклад в развитие района',
    initials: 'К',
    to: '/legacy/time-thread/kryzhanovsky',
  },
  {
    id: 'popov-la',
    name: 'Леонид Андреевич Попов',
    role: 'Народный поэт Якутии, прозаик, драматург, очеркист, переводчик. Член СП СССР',
    initials: 'ЛП',
    to: '/legacy/time-thread/popov-leonid',
    photo: photo14,
  },
  {
    id: 'popov-mp',
    name: 'Мисаил Павлович Попов',
    role: 'Православный священник и просветитель',
    initials: 'МП',
    to: '/legacy/time-thread/popov-misail',
  },
  {
    id: 'timofeev-tereshkin',
    name: 'Михаил Николаев Тимофеев-Терешкин',
    role: 'Советский писатель, общественный деятель и один из основоположников якутской советской литературы',
    initials: 'МТ',
    to: '/legacy/time-thread/timofeev-tereshkin',
    photo: photo16,
  },
  {
    id: 'samsonovy',
    name: 'Никита и Никандр Самсоновы',
    role: 'Исторические деятели, стоявшие у истоков знаменитой сунтарской педагогической династии',
    initials: 'НС',
    to: '/legacy/time-thread/samsonovy',
    photo: photo17,
  },
  {
    id: 'sergeev-ne',
    name: 'Николай Егорович Сергеев',
    role: 'Поэт, журналист, краевед, активный участник художественной самодеятельности',
    initials: 'НС',
    to: '/legacy/time-thread/sergeev',
    photo: photo18,
  },
  {
    id: 'maksimova',
    name: 'Октябрина Прокопьевна Максимова',
    role: 'Краевед, общественный деятель, исследователь истории родного края и народный мастер',
    initials: 'ОМ',
    to: '/legacy/time-thread/maksimova',
    photo: photo19,
  },
  {
    id: 'lisakovich',
    name: 'Пётр Иосифович Лисакович',
    role: 'Военный педагог, полковник в отставке, кандидат педагогических наук и преподаватель математики',
    initials: 'ПЛ',
    to: '/legacy/time-thread/lisakovich',
    photo: photo20,
  },
  {
    id: 'morskoy',
    name: 'Пуд Михайлович Морской',
    role: 'Общественный и советский деятель',
    initials: 'ПМ',
    to: '/legacy/time-thread/morskoy',
  },
  {
    id: 'sylgytov',
    name: 'Степан Николаевич Сылгытов',
    role: 'Первый начальник паспортного стола Сунтарского района, герой войны',
    initials: 'СС',
    to: '/legacy/time-thread/sylgytov',
    photo: photo22,
  },
];

const COLLECTIONS = [
  {
    id: 'zapadno-kangalassky',
    name: 'Уроженцы Западно-Кангаласского улуса',
    role: 'В системе народного образования Сунтарского района',
    initials: 'У',
    to: '/legacy/time-thread/zapadno-kangalassky',
  },
  {
    id: 'repressirovannye',
    name: 'Репрессированные',
    initials: 'Р',
    to: '/legacy/time-thread/repressirovannye',
  },
  {
    id: 'pervye-zhenshiny',
    name: 'Первые женщины учителя Сунтарского улуса',
    initials: 'П',
    to: '/legacy/time-thread/pervye-zhenshiny',
  },
  {
    id: 'bekrenevy',
    name: 'Бекреневы в метрических книгах',
    initials: 'Б',
    to: '/legacy/time-thread/bekrenevy',
  },
  {
    id: 'kraevedy',
    name: 'Краеведы Сунтарского улуса',
    initials: 'К',
    to: '/legacy/time-thread/kraevedy',
  },
];

function PersonCard({ item }) {
  const Tag = item.to ? Link : 'article';
  const props = item.to ? { to: item.to } : {};
  return (
    <Tag className="person-card" {...props}>
      <div className="person-card__photo">
        {item.photo ? (
          <img src={item.photo} alt="" className="person-card__photo-img" />
        ) : (
          <span className="person-card__initials">{item.initials}</span>
        )}
      </div>
      <div className="person-card__scrim" />
      <div className="person-card__text">
        <h3 className="person-card__name">{item.name}</h3>
        {item.role && <p className="person-card__role">{item.role}</p>}
      </div>
    </Tag>
  );
}

const TABS = [
  { id: 'all', label: 'Все' },
  { id: 'people', label: 'Личности' },
  { id: 'collections', label: 'Тематические подборки' },
];

export default function TimeThreadPage() {
  const [tab, setTab] = useState('all');
  const showPeople = tab === 'all' || tab === 'people';
  const showCollections = tab === 'all' || tab === 'collections';

  return (
    <div className="page">
      <Header theme="onLight" />

      <main className="timethread-page">
        <div className="timethread-page__inner">
          <div className="bio-breadcrumbs bio-breadcrumbs--center">
            <Link to="/">Главная</Link>
            <span>/</span>
            <Link to="/legacy">Наследие краеведа</Link>
            <span>/</span>
            <span>Времен связующая нить</span>
          </div>

          <div className="timethread-page__head">
            <h1 className="awards-page__title">Времен связующая нить</h1>
            <p className="awards-page__subtitle">Да возродится имя сие...</p>
          </div>

          <div className="timethread-tabs">
            {TABS.map((t) => (
              <button
                key={t.id}
                type="button"
                className={`timethread-tabs__btn ${tab === t.id ? 'timethread-tabs__btn--active' : ''}`}
                onClick={() => setTab(t.id)}>
                {t.label}
              </button>
            ))}
          </div>

          {showPeople && (
            <section className="timethread-section">
              <h2 className="timethread-section__title">Личности</h2>
              <div className="timethread-grid">
                {PEOPLE.map((p) => (
                  <PersonCard key={p.id} item={p} />
                ))}
              </div>
            </section>
          )}

          {showCollections && (
            <section className="timethread-section">
              <h2 className="timethread-section__title">Тематические подборки</h2>
              <div className="timethread-grid">
                {COLLECTIONS.map((c) => (
                  <PersonCard key={c.id} item={c} />
                ))}
              </div>
            </section>
          )}
        </div>
      </main>

      <Footer />
    </div>
  );
}
