import Header from './Header.jsx';
import Footer from './Footer.jsx';
import { Link } from './router.jsx';
import biography1 from './assets/images/biography/biography1.jpg';
import biography2 from './assets/images/biography/biography2.jpg';
import biography3 from './assets/images/biography/biography3.jpg';
import biography4 from './assets/images/biography/biography4.jpg';
import biography5 from './assets/images/biography/biography5.jpg';
import biography6 from './assets/images/biography/biography6.jpg';
import biography7 from './assets/images/biography/biography7.jpg';
import biography8 from './assets/images/biography/biography8.jpg';
import biography9 from './assets/images/biography/biography9.jpg';
import biography10 from './assets/images/biography/biography10.jpg';

// A rotated "photo card" placeholder — same card/shadow/rotation geometry
// as the real design, just with a flat placeholder fill instead of a real
// photo. Swap in a real <img src="..."> inside .photo-card__inner later.
function PhotoCard({ left, top, width, height, rotate, innerWidth, innerHeight, src }) {
  return (
    <div
      className="photo-card"
      style={{ left, top, width, height, transform: `rotate(${rotate}deg)` }}>
      <img src={src} className="photo-card__photo" />
    </div>
  );
}

function TextBlock({ children }) {
  return <div className="bio-text">{children}</div>;
}

export default function BiographyPage() {
  return (
    <div className="page">
      <Header theme="onLight" />

      <main className="bio-page">
        <div className="bio-page__inner">
          <div className="bio-page__head">
            <div className="bio-breadcrumbs">
              <Link to="/">О Яковлеве</Link>
              <span>/</span>
              <span>Биография</span>
            </div>
            <h1 className="bio-title">Биография</h1>
          </div>

          {/* Section 1 — birth & school */}
          <section className="bio-section">
            <TextBlock>
              <p>
                Аркадий Егорович Яковлев родился <strong>29 августа 1976 года</strong> в селе Сунтар
                Сунтарского района Якутской АССР в семье Екатерины Николаевны и Егора Яковлевых.
              </p>
              <p>
                <strong>В 1983–1993 гг.</strong> учился в Сунтарской средней школе № 1 имени А.П.
                Павлова, также <strong>в 1987–1992 гг.</strong> учился в Сунтарской музыкальной
                школе по классу «духовой оркестр».
              </p>
            </TextBlock>
            <div className="photo-pair" style={{ height: 651 }}>
              <PhotoCard
                left={12}
                top={0}
                width={355}
                height={522}
                rotate={-3.8}
                innerWidth={331}
                innerHeight={498}
                src={biography1}
              />
              <PhotoCard
                left={388}
                top={13}
                width={812}
                height={605}
                rotate={1.49}
                innerWidth={788}
                innerHeight={581}
                src={biography2}
              />
            </div>
          </section>

          {/* Section 2 — education */}
          <section className="bio-section">
            <TextBlock>
              <p>
                <strong>В 1998 году</strong> окончил биолого-географический факультет Якутского
                государственного университета имени М.К. Аммосова, получил специальность{' '}
                <strong>«Географ. Преподаватель географии».</strong>
              </p>
              <p>
                <strong>В 2005 году</strong> окончил заочное отделение исторического факультета ЯГУ,
                получил специальность <strong>«Учитель истории».</strong>
              </p>
              <p>
                <strong>В 2005–2009 годах</strong> учился в аспирантуре{' '}
                <strong>
                  Института гуманитарных исследований и проблем малочисленных народов Севера
                </strong>{' '}
                СО АН РФ.
              </p>
            </TextBlock>
            <div className="photo-pair" style={{ height: 541 }}>
              <PhotoCard
                left={19}
                top={59}
                width={658}
                height={443}
                rotate={-2}
                innerWidth={634}
                innerHeight={419}
                src={biography3}
              />
              <PhotoCard
                left={630}
                top={0}
                width={609}
                height={409}
                rotate={1.76}
                innerWidth={585}
                innerHeight={385}
                src={biography4}
              />
            </div>
          </section>

          {/* Section 3 — career */}
          <section className="bio-section">
            <TextBlock>
              <p>
                <strong>В 1998–2000 годах</strong> работал{' '}
                <strong>директором Сунтарского музея народного творчества, в 2001 году</strong> был
                назначен <strong>генеральным директором комплекса имени С.А. Зверева.</strong>
              </p>
              <p>
                <strong>В 1999–2000, 2001–2006, 2006–2007 годах</strong> работал учителем географии,
                истории и обществознания в родной{' '}
                <strong>Сунтарской средней школе № 1 имени А.П. Павлова.</strong>
              </p>
              <p>
                <strong>В 2001–2011 годах</strong> был педагогом дополнительного образования
                Сунтарского центра детского творчества, в эти годы был также методистом по музейному
                делу Сунтарского управления образования,{' '}
                <strong>курировал программу «Шаг в будущее».</strong>
              </p>
              <p>
                <strong>С 2011 года до последнего дня жизни</strong> был{' '}
                <strong>заведующим муниципальным архивом МР «Сунтарский улус (район)».</strong>
              </p>
            </TextBlock>
            <div className="photo-pair" style={{ height: 464 }}>
              <PhotoCard
                left={7}
                top={23}
                width={571}
                height={403}
                rotate={0.09}
                innerWidth={547}
                innerHeight={379}
                src={biography5}
              />
              <PhotoCard
                left={579}
                top={0}
                width={634}
                height={445}
                rotate={0.36}
                innerWidth={610}
                innerHeight={421}
                src={biography6}
              />
            </div>
          </section>

          {/* Section 4 — achievements */}
          <section className="bio-section">
            <TextBlock>
              <p>
                Аркадий Егорович — <strong>отличник образования Республики Саха (Якутия)</strong>,
                обладатель{' '}
                <strong>
                  серебряного знака Государственной архивной службы Республики Саха (Якутия).
                </strong>{' '}
                Активно занимался <strong>краеведением и публикаторской деятельностью</strong>, был
                автором и соавтором <strong>большого количества книг</strong> по истории родного
                края, знатоком истории края и <strong>ярким летописцем</strong> родного Сунтарского
                района.
              </p>
              <p>
                Упорство и трудолюбие, дотошность и вдумчивость, доказательность в исследованиях,{' '}
                <strong>опирающаяся только на документальную базу</strong>, архивные документы и
                инструменты науки, последовательность и системность в изучении истории края, тесное
                сотрудничество с учёными-историками и архивными работниками позволили ему стать{' '}
                <strong>истинным знатоком края</strong>.
              </p>
            </TextBlock>
            <div className="photo-pair" style={{ height: 459 }}>
              <PhotoCard
                left={549.18}
                top={0}
                width={666}
                height={385}
                rotate={0.85}
                innerWidth={642}
                innerHeight={361}
                src={biography7}
              />
              <PhotoCard
                left={16}
                top={10.14}
                width={600}
                height={427}
                rotate={-1.13}
                innerWidth={576}
                innerHeight={403}
                src={biography8}
              />
            </div>
          </section>

          {/* Section 5 — interests & Day of Suntar ulus */}
          <section className="bio-section">
            <TextBlock>
              <p>
                <strong>История района и наслегов,</strong> административно-территориальное
                устройство района и наслегов, православная церковь и метрические книги, история
                системы образования, уточнение биографий известных людей —{' '}
                <strong>круг интересов краеведа Аркадия Егоровича был обширным.</strong>
              </p>
              <p>
                Краевед Аркадий Егорович вошёл в жизнь каждого жителя Сунтарского района и тем, что
                благодаря его поиску и настойчивости был найден документ, датированный{' '}
                <strong>21 сентября 1801 года</strong>, — рапорт с первым письменным упоминанием
                «головы Сунтарских осьми наслегов» улуса Тимофея Мокрошубова. Этот день по
                ходатайству Аркадия Егоровича и по решению Главы улуса Григорьева Анатолия
                Васильевича и Улусного Собрания депутатов <strong>в 2017 году</strong> был объявлен{' '}
                <strong>Днём Сунтарского улуса</strong>. С 2017 года День улуса каждый год
                празднуется как официальная дата муниципального района.
              </p>
            </TextBlock>
            <div className="photo-pair" style={{ height: 711 }}>
              <PhotoCard
                left={56.82}
                top={9.15}
                width={579}
                height={650}
                rotate={-1.71}
                innerWidth={555}
                innerHeight={626}
                src={biography9}
              />
              <PhotoCard
                left={617.94}
                top={37.05}
                width={528}
                height={589}
                rotate={3.82}
                innerWidth={504}
                innerHeight={565}
                src={biography10}
              />
            </div>
          </section>

          {/* Closing section — quote + dedication, no photos */}
          <section className="bio-section bio-section--closing">
            <TextBlock>
              <p>
                «Краеведческое движение в Сунтарском районе в начале XXI столетия приобрело
                качественно новый, более высокий уровень благодаря тому, что эту эстафету принял и
                практически возглавил молодой и, к сожалению, безвременно ушедший в этом году
                Аркадий Егорович Яковлев», —{' '}
                <strong>отмечает доктор исторических наук Боякова Сардана Ильинична</strong> в своих
                воспоминаниях о нем.
              </p>
              <p>
                <strong>
                  Сайт памяти Аркадия Егоровича — дань его памяти, знак уважения к его творчеству.
                </strong>{' '}
                Он составлен из статей и книг, публикаций в печати и рукописей автора. Согласие на
                использование его интеллектуального наследства предоставила мать Аркадия Егоровича —
                Екатерина Николаевна. Его труд — часть духовного богатства района, которая{' '}
                <strong>должна быть доступна каждому его жителю,</strong> которому интересна история
                родного края.
              </p>
              <p className="bio-closing-heading">Благодарим, гордимся, помним…</p>
            </TextBlock>
          </section>
        </div>
      </main>

      <Footer />
    </div>
  );
}
