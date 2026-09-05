import { useState } from 'react';
import Header from './Header.jsx';
import Footer from './Footer.jsx';
import { Link } from './router.jsx';

const PEOPLE = [
  { id: 'kunde', name: 'Алексей Андреевич Иванов – Күндэ', role: 'Классик якутской литературы', initials: 'АИ', to: '/legacy/time-thread/kunde' },
  { id: 'buluuyuskey', name: 'Альберт Семенович Бүлүүйүскэй', role: 'Известный якутский поэт и переводчик', initials: 'АБ', to: '/legacy/time-thread/buluuyuskey' },
  { id: 'pavlov', name: 'Андрей Петрович Павлов', role: 'Государственный деятель Якутии', initials: 'АП', to: '/legacy/time-thread/pavlov' },
  { id: 'kalachikov', name: 'Афанасий Николаевич Калачиков', role: 'Советский труженик, ветеран тыла и труда', initials: 'АК', to: '/legacy/time-thread/kalachikov' },
  { id: 'merkuryev', name: 'Василий Павлович Меркурьев', role: 'Член Союза журналистов СССР и России', initials: 'ВМ', to: '/legacy/time-thread/merkuryev' },
  { id: 'sementsul', name: 'Валерий Ульянович Семенцул', role: 'Преподаватель музыки', initials: 'ВС', to: '/legacy/time-thread/sementsul' },
  { id: 'mekumyanov', name: 'Гаврил Еремеевич Мекумянов', role: 'Один из первых ревкомов Сунтарской волости', initials: 'ГМ', to: '/legacy/time-thread/mekumyanov' },
  {
    id: 'tereshkin',
    name: 'Георгий Петрович Терешкин',
    role: 'Кавалер орденов Св. Станислава II степени, Св. Анны III степени и нескольких медалей. Потомственный почетный гражданин',
    initials: 'ГТ',
    to: '/legacy/time-thread/tereshkin',
  },
  { id: 'popov-gy', name: 'Георгий Яковлевич Попов', role: 'Священнослужитель Олёкминской церкви, составитель «Сокращённого катихизиса»', initials: 'ГП', to: '/legacy/time-thread/popov-georgy' },
  { id: 'popov-gm', name: 'Григорий Мисаилович Попов', role: 'Представитель династии дореволюционных священников', initials: 'ГП', to: '/legacy/time-thread/popov-grigory' },
  { id: 'sivtsev', name: 'Дмитрий Дмитриевич Сивцев', role: 'Учитель Сунтарского училища, губернский секретарь', initials: 'ДС', to: '/legacy/time-thread/sivtsev' },
  { id: 'petrov-ek', name: 'Егор Константинович Петров', role: 'Снайпер', initials: 'ЕП', to: '/legacy/time-thread/petrov' },
  {
    id: 'kryzhanovsky',
    name: 'Крыжановские на общественных должностях',
    role: 'Династия, представители которой внесли значительный вклад в развитие района',
    initials: 'К',
    to: '/legacy/time-thread/kryzhanovsky',
  },
  { id: 'popov-la', name: 'Леонид Андреевич Попов', role: 'Народный поэт Якутии, прозаик, драматург, очеркист, переводчик. Член СП СССР', initials: 'ЛП', to: '/legacy/time-thread/popov-leonid' },
  { id: 'popov-mp', name: 'Мисаил Павлович Попов', role: 'Православный священник и просветитель', initials: 'МП', to: '/legacy/time-thread/popov-misail' },
  {
    id: 'timofeev-tereshkin',
    name: 'Михаил Николаев Тимофеев-Терешкин',
    role: 'Советский писатель, общественный деятель и один из основоположников якутской советской литературы',
    initials: 'МТ',
    to: '/legacy/time-thread/timofeev-tereshkin',
  },
  {
    id: 'samsonovy',
    name: 'Никита и Никандр Самсоновы',
    role: 'Исторические деятели, стоявшие у истоков знаменитой сунтарской педагогической династии',
    initials: 'НС',
    to: '/legacy/time-thread/samsonovy',
  },
  { id: 'sergeev-ne', name: 'Николай Егорович Сергеев', role: 'Поэт, журналист, краевед, активный участник художественной самодеятельности', initials: 'НС', to: '/legacy/time-thread/sergeev' },
  {
    id: 'maksimova',
    name: 'Октябрина Прокопьевна Максимова',
    role: 'Краевед, общественный деятель, исследователь истории родного края и народный мастер',
    initials: 'ОМ',
    to: '/legacy/time-thread/maksimova',
  },
  {
    id: 'lisakovich',
    name: 'Пётр Иосифович Лисакович',
    role: 'Военный педагог, полковник в отставке, кандидат педагогических наук и преподаватель математики',
    initials: 'ПЛ',
    to: '/legacy/time-thread/lisakovich',
  },
  { id: 'morskoy', name: 'Пуд Михайлович Морской', role: 'Общественный и советский деятель местного значения', initials: 'ПМ', to: '/legacy/time-thread/morskoy' },
  { id: 'sylgytov', name: 'Степан Николаевич Сылгытов', role: 'Первый начальник паспортного стола Сунтарского района, герой войны', initials: 'СС', to: '/legacy/time-thread/sylgytov' },
];

const COLLECTIONS = [
  { id: 'zapadno-kangalassky', name: 'Уроженцы Западно-Кангаласского улуса', role: 'В системе народного образования Сунтарского района', initials: 'У', to: '/legacy/time-thread/zapadno-kangalassky' },
  { id: 'repressirovannye', name: 'Репрессированные', initials: 'Р', to: '/legacy/time-thread/repressirovannye' },
  { id: 'pervye-zhenshiny', name: 'Первые женщины учителя Сунтарского улуса', initials: 'П', to: '/legacy/time-thread/pervye-zhenshiny' },
  { id: 'bekrenevy', name: 'Бекреневы в метрических книгах', initials: 'Б', to: '/legacy/time-thread/bekrenevy' },
  { id: 'kraevedy', name: 'Краеведы Сунтарского улуса', initials: 'К', to: '/legacy/time-thread/kraevedy' },
];

function PersonCard({ item }) {
  const Tag = item.to ? Link : 'article';
  const props = item.to ? { to: item.to } : {};
  return (
    <Tag className="person-card" {...props}>
      <div className="person-card__photo">
        <span className="person-card__initials">{item.initials}</span>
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
            <Link to="/legacy">Наследие</Link>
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
