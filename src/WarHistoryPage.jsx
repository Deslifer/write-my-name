import Header from './Header.jsx';
import Footer from './Footer.jsx';
import { Link } from './router.jsx';
import warHistory1 from './assets/images/war-history/war-history1.jpg';
import warHistory2 from './assets/images/war-history/war-history2.jpg';
import warHistory3 from './assets/images/war-history/war-history3.jpg';
import warHistory4 from './assets/images/war-history/war-history4.jpg';

function PhotoBlock({ image, wide, caption }) {
  return (
    <figure className="warhist-photo">
      <div className={`warhist-photo__frame ${wide ? 'warhist-photo__frame--wide' : ''}`}>
        <img src={image} />
      </div>
      {caption && <figcaption className="warhist-photo__caption">{caption}</figcaption>}
    </figure>
  );
}

export default function WarHistoryPage() {
  return (
    <div className="page">
      <Header theme="onLight" />

      <main className="warhist-page">
        <div className="warhist-page__inner">
          <div className="bio-breadcrumbs bio-breadcrumbs--center">
            <Link to="/">Главная</Link>
            <span>/</span>
            <Link to="/legacy">Наследие краеведа</Link>
            <span>/</span>
            <Link to="/key-events">Ключевые события в истории района</Link>
            <span>/</span>
            <span>У каждого из нас своя история войны</span>
          </div>

          <div className="warhist-page__head">
            <h1 className="awards-page__title">У каждого из нас своя история войны</h1>
            <p className="warhist-page__note">
              (Написано Яковлевым А.Е. для книги «Во имя жизни», 2015 г.)
            </p>
          </div>

          <div className="warhist-page__body">
            <section className="warhist-block">
              <PhotoBlock
                wide
                image={warHistory1}
                caption="Братья Калачиковы. Страница из альбома Г.Е. Сергеева"
              />
              <p className="bio-text__p">
                Уже минуло семь десятков лет со дня окончания Великой Отечественной войны. С
                удалением времени все меньше остаётся живых свидетелей тех ужасных лет. Тем
                актуальнее становится изучение письменных источников, освещающих тогдашнюю историю.
                Кроме многочисленных воспоминаний, а также других личных документов, ждут своего
                времени документы военного времени, хранящиеся в улусном архиве. Если архивные дела
                по отдельным колхозам и наслежным Советам мало сохранились, то документы райсовета и
                инспектуры государственной статистики богаты фактологическим материалом, хотя и
                официального характера.
              </p>
              <p className="bio-text__p">
                Для меня первые впечатления об истории района в годы войны связаны с первой
                учительницей — Раисой Архиповной. В годы ВОВ она, как и мы, была ученицей начальных
                классов. Раиса Архиповна во время уроков вспоминала об уроках при свете свечей, об
                обучении письму пером. Мне особенно сильно запомнился её рассказ о мёртвом человеке,
                который умер от голода на улице и долгое время лежал на пути в школу.
              </p>
            </section>

            <section className="warhist-block">
              <PhotoBlock
                image={warHistory2}
                caption="Аркадий Егорович с первой учительницей — Раисой Архиповной Саввиновой (из личного архива Яковлева А.Е.)"
              />
              <p className="bio-text__p">
                В мои студенческие годы о своём военном детстве рассказала бабушка Варвара Осиповна.
                После призыва на фронт отца ей пришлось бросить школу, чтобы ухаживать за мамой,
                сломавшей ногу, и за младшими. Для неё самым ярким воспоминанием тех лет является
                миска каши, которую давала мама вечером. Съев кашу, она сразу же начинала ждать
                следующего вечера, когда можно будет съесть очередную порцию.
              </p>
              <p className="bio-text__p">
                В нашей семье много говорили о Христофоре Николаевиче Яковлеве, брате деда. Он по
                тем временам был образованным человеком, работал бухгалтером. Перед войной был
                председателем колхоза «Партизан» Сунтарского нассовета. По воспоминаниям родных, он
                не воспрепятствовал забою колхозных лошадей во время голода. Поэтому руководство
                района для него дало возможность выбора: или в тюрьму, или на фронт. Он ушёл на
                войну добровольцем летом 1942 года. Из документов известно, что Христофор Николаевич
                служил в лыжном батальоне и умер от истощения в городе Калуга.
              </p>
            </section>

            <section className="warhist-block">
              <PhotoBlock image={warHistory3} caption="Христофор Николаевич Яковлев" />
              <p className="bio-text__p">
                Мой прадед со стороны матери Фокин Осип Николаевич был тоже мобилизован, однако
                никаких документов о его службе пока не обнаружено.
              </p>
              <p className="bio-text__p">
                В этом юбилейном году я узнал, что мой дед, Калачиков Степан Николаевич, тоже
                участник войны. Это показывает, что нас ждут ещё много больших и малых открытий.
              </p>
            </section>

            <section className="warhist-block">
              <PhotoBlock image={warHistory4} caption="Степан Николаевич Калачиков" />
            </section>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
