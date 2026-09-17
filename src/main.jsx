import React from 'react';
import ReactDOM from 'react-dom/client';
import { RouterProvider, useRoute } from './router.jsx';
import App from './App.jsx';
import PublicationsPage from './PublicationsPage.jsx';
import PublicationDetailPage from './PublicationDetailPage.jsx';
import AtlasPage from './AtlasPage.jsx';
import BiographyPage from './BiographyPage.jsx';
import AwardsPage from './AwardsPage.jsx';
import ScientistsPage from './ScientistsPage.jsx';
import ScientistDetailPage from './ScientistDetailPage.jsx';
import GalleryPage from './GalleryPage.jsx';
import AlbumPage from './AlbumPage.jsx';
import LegacyPage from './LegacyPage.jsx';
import ChurchHistoryPage from './ChurchHistoryPage.jsx';
import EducationHistoryPage from './EducationHistoryPage.jsx';
import GeographerHistorianPage from './GeographerHistorianPage.jsx';
import DemographerPage from './DemographerPage.jsx';
import BuildingTeamsPage from './BuildingTeamsPage.jsx';
import MunicipalSymbolsPage from './MunicipalSymbolsPage.jsx';
import TimeThreadPage from './TimeThreadPage.jsx';
import { albertBuluuyuskey } from './data/people/albertBuluuyuskey.js';
import { kraevedy } from './data/people/kraevedy.js';
import { timofeevTereshkin } from './data/people/timofeevTereshkin.js';
import { maksimova } from './data/people/maksimova.js';
import { morskoy } from './data/people/morskoy.js';
import { kalachikov } from './data/people/kalachikov.js';
import { merkuryev } from './data/people/merkuryev.js';
import { sylgytov } from './data/people/sylgytov.js';
import { kryzhanovsky } from './data/people/kryzhanovsky.js';
import { mekumyanov } from './data/people/mekumyanov.js';
import { sementsul } from './data/people/sementsul.js';
import { sergeevNE } from './data/people/sergeevNE.js';
import { pervyeZhenshiny } from './data/people/pervyeZhenshiny.js';
import { bekrenevy } from './data/people/bekrenevy.js';
import { kunde } from './data/people/kunde.js';
import { pavlov } from './data/people/pavlov.js';
import { popovMisail } from './data/people/popovMisail.js';
import { popovGrigory } from './data/people/popovGrigory.js';
import { popovGeorgy } from './data/people/popovGeorgy.js';
import { popovLeonid } from './data/people/popovLeonid.js';
import { petrovEK } from './data/people/petrovEK.js';
import { sivtsev } from './data/people/sivtsev.js';
import { lisakovich } from './data/people/lisakovich.js';
import { samsonovy } from './data/people/samsonovy.js';
import { tereshkinGP } from './data/people/tereshkinGP.js';
import { zapadnoKangalassky } from './data/people/zapadnoKangalassky.js';
import { repressirovannye } from './data/people/repressirovannye.js';
import KeyEventsPage from './KeyEventsPage.jsx';
import WarHistoryPage from './WarHistoryPage.jsx';
import InstitutionsPage from './InstitutionsPage.jsx';
import ArticlePage from './ArticlePage.jsx';
import { library } from './data/institutionArticles/library.js';
import { lawEnforcement } from './data/institutionArticles/lawEnforcement.js';
import { tuberculosisHouse } from './data/institutionArticles/tuberculosisHouse.js';
import { health } from './data/institutionArticles/health.js';
import { post } from './data/institutionArticles/post.js';
import { culture } from './data/institutionArticles/culture.js';
import { sport } from './data/institutionArticles/sport.js';
import { agriculture } from './data/institutionArticles/agriculture.js';
import { ispolkom1959 } from './data/institutionArticles/ispolkom1959.js';
import { archive } from './data/institutionArticles/archive.js';
import { museums } from './data/institutionArticles/museums.js';
import TheatrePage from './TheatrePage.jsx';
import './styles/base.css';
import './styles/home.css';
import './styles/atlas.css';
import './styles/biography.css';
import './styles/awards.css';
import './styles/scientists.css';
import './styles/scientist-detail.css';
import './styles/gallery.css';
import './styles/album.css';
import './styles/legacy.css';
import './styles/war-history.css';
import './styles/key-events.css';
import './styles/institutions.css';
import './styles/timethread.css';
import './styles/article-page.css';
import './styles/theatre.css';
import './styles/publications.css';
import './styles/publication-detail.css';
import './styles/church-history.css';
import './styles/education-history.css';
import './styles/geographer-historian.css';
import './styles/demographer.css';
import './styles/building-teams.css';
import './styles/municipal-symbols.css';

// Хлебные крошки для страниц альбома/публикации, когда на них переходят
// с плиток раздела "Географ-историк" (см. src/data/geographerHistorian.js).
const GEOGRAPHER_HISTORIAN_BREADCRUMB = [
  { label: 'Главная', to: '/' },
  { label: 'Наследие краеведа', to: '/legacy' },
  { label: 'Географ-историк', to: '/legacy/geographer-historian' },
];

function Root() {
  const { path } = useRoute();
  if (path === '/atlas') return <AtlasPage />;
  if (path === '/biography') return <BiographyPage />;
  if (path === '/awards') return <AwardsPage />;
  if (path === '/scientists') return <ScientistsPage />;
  if (path.startsWith('/scientists/'))
    return <ScientistDetailPage slug={path.slice('/scientists/'.length)} />;
  if (path === '/gallery') return <GalleryPage />;
  if (path.startsWith('/gallery/')) return <AlbumPage slug={path.slice('/gallery/'.length)} />;
  if (path === '/legacy/education-history/clippings')
    return (
      <AlbumPage
        slug={encodeURIComponent('Газетные вырезки')}
        breadcrumb={[
          { label: 'Главная', to: '/' },
          { label: 'Наследие краеведа', to: '/legacy' },
          { label: 'История образования, школ', to: '/legacy/education-history' },
        ]}
      />
    );
  if (path === '/legacy') return <LegacyPage />;
  if (path === '/legacy/church-history') return <ChurchHistoryPage />;
  if (path === '/legacy/education-history') return <EducationHistoryPage />;
  if (path === '/legacy/geographer-historian') return <GeographerHistorianPage />;
  // Плитки на странице "Географ-историк" ведут сюда: либо на альбом с
  // фотографиями (та же карусель, что и в общей фотогалерее), либо на
  // детальную страницу публикации (тот же вид, что и в разделе
  // "Публикаторская деятельность") — но с хлебными крошками
  // "Наследие / Географ-историк / ...". См. src/data/geographerHistorian.js.
  if (path.startsWith('/legacy/geographer-historian/album/'))
    return (
      <AlbumPage
        slug={path.slice('/legacy/geographer-historian/album/'.length)}
        breadcrumb={GEOGRAPHER_HISTORIAN_BREADCRUMB}
      />
    );
  if (path.startsWith('/legacy/geographer-historian/publication/'))
    return (
      <PublicationDetailPage
        id={path.slice('/legacy/geographer-historian/publication/'.length)}
        breadcrumb={GEOGRAPHER_HISTORIAN_BREADCRUMB}
      />
    );
  if (path === '/legacy/demographer') return <DemographerPage />;
  if (path === '/legacy/building-teams') return <BuildingTeamsPage />;
  if (path === '/legacy/municipal-symbols') return <MunicipalSymbolsPage />;
  if (path === '/legacy/municipal-symbols/album')
    return (
      <AlbumPage
        slug={encodeURIComponent('День Сунтара')}
        breadcrumb={[
          { label: 'Главная', to: '/' },
          { label: 'Наследие краеведа', to: '/legacy' },
          { label: 'Символы муниципалитета', to: '/legacy/municipal-symbols' },
        ]}
      />
    );
  if (path === '/legacy/time-thread') return <TimeThreadPage />;
  if (path === '/legacy/time-thread/buluuyuskey') return <ArticlePage {...albertBuluuyuskey} />;
  if (path === '/legacy/time-thread/kraevedy') return <ArticlePage {...kraevedy} />;
  if (path === '/legacy/time-thread/timofeev-tereshkin') return <ArticlePage {...timofeevTereshkin} />;
  if (path === '/legacy/time-thread/maksimova') return <ArticlePage {...maksimova} />;
  if (path === '/legacy/time-thread/morskoy') return <ArticlePage {...morskoy} />;
  if (path === '/legacy/time-thread/kalachikov') return <ArticlePage {...kalachikov} />;
  if (path === '/legacy/time-thread/merkuryev') return <ArticlePage {...merkuryev} />;
  if (path === '/legacy/time-thread/sylgytov') return <ArticlePage {...sylgytov} />;
  if (path === '/legacy/time-thread/kryzhanovsky') return <ArticlePage {...kryzhanovsky} />;
  if (path === '/legacy/time-thread/mekumyanov') return <ArticlePage {...mekumyanov} />;
  if (path === '/legacy/time-thread/sementsul') return <ArticlePage {...sementsul} />;
  if (path === '/legacy/time-thread/sergeev') return <ArticlePage {...sergeevNE} />;
  if (path === '/legacy/time-thread/pervye-zhenshiny') return <ArticlePage {...pervyeZhenshiny} />;
  if (path === '/legacy/time-thread/bekrenevy') return <ArticlePage {...bekrenevy} />;
  if (path === '/legacy/time-thread/kunde') return <ArticlePage {...kunde} />;
  if (path === '/legacy/time-thread/pavlov') return <ArticlePage {...pavlov} />;
  if (path === '/legacy/time-thread/popov-misail') return <ArticlePage {...popovMisail} />;
  if (path === '/legacy/time-thread/popov-grigory') return <ArticlePage {...popovGrigory} />;
  if (path === '/legacy/time-thread/popov-georgy') return <ArticlePage {...popovGeorgy} />;
  if (path === '/legacy/time-thread/popov-leonid') return <ArticlePage {...popovLeonid} />;
  if (path === '/legacy/time-thread/petrov') return <ArticlePage {...petrovEK} />;
  if (path === '/legacy/time-thread/sivtsev') return <ArticlePage {...sivtsev} />;
  if (path === '/legacy/time-thread/lisakovich') return <ArticlePage {...lisakovich} />;
  if (path === '/legacy/time-thread/samsonovy') return <ArticlePage {...samsonovy} />;
  if (path === '/legacy/time-thread/tereshkin') return <ArticlePage {...tereshkinGP} />;
  if (path === '/legacy/time-thread/zapadno-kangalassky') return <ArticlePage {...zapadnoKangalassky} />;
  if (path === '/legacy/time-thread/repressirovannye') return <ArticlePage {...repressirovannye} />;
  if (path === '/key-events/war-history') return <WarHistoryPage />;
  if (path === '/key-events') return <KeyEventsPage />;
  if (path === '/institutions') return <InstitutionsPage />;
  if (path === '/institutions/library') return <ArticlePage {...library} />;
  if (path === '/institutions/law-enforcement') return <ArticlePage {...lawEnforcement} />;
  if (path === '/institutions/tuberculosis-house') return <ArticlePage {...tuberculosisHouse} />;
  if (path === '/institutions/health') return <ArticlePage {...health} />;
  if (path === '/institutions/post') return <ArticlePage {...post} />;
  if (path === '/institutions/culture') return <ArticlePage {...culture} />;
  if (path === '/institutions/sport') return <ArticlePage {...sport} />;
  if (path === '/institutions/agriculture') return <ArticlePage {...agriculture} />;
  if (path === '/institutions/ispolkom-1959') return <ArticlePage {...ispolkom1959} />;
  if (path === '/institutions/archive') return <ArticlePage {...archive} />;
  if (path === '/institutions/museums') return <ArticlePage {...museums} />;
  if (path === '/institutions/theatre') return <TheatrePage />;
  if (path === '/publications') return <PublicationsPage />;
  if (path.startsWith('/publications/'))
    return <PublicationDetailPage id={path.slice('/publications/'.length)} />;
  return <App />;
}

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <RouterProvider>
      <Root />
    </RouterProvider>
  </React.StrictMode>,
);