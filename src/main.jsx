import React from 'react'
import ReactDOM from 'react-dom/client'
import { RouterProvider, useRoute } from './router.jsx'
import App from './App.jsx'
import AtlasPage from './AtlasPage.jsx'
import BiographyPage from './BiographyPage.jsx'
import AwardsPage from './AwardsPage.jsx'
import ScientistsPage from './ScientistsPage.jsx'
import ScientistDetailPage from './ScientistDetailPage.jsx'
import GalleryPage from './GalleryPage.jsx'
import AlbumPage from './AlbumPage.jsx'
import './App.css'

function Root() {
  const { path } = useRoute()
  if (path === '/atlas') return <AtlasPage />
  if (path === '/biography') return <BiographyPage />
  if (path === '/awards') return <AwardsPage />
  if (path === '/scientists') return <ScientistsPage />
  if (path.startsWith('/scientists/')) return <ScientistDetailPage slug={path.slice('/scientists/'.length)} />
  if (path === '/gallery') return <GalleryPage />
  if (path.startsWith('/gallery/')) return <AlbumPage slug={path.slice('/gallery/'.length)} />
  return <App />
}

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <RouterProvider>
      <Root />
    </RouterProvider>
  </React.StrictMode>,
)
