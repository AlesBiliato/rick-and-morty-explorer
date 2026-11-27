import { HashRouter, Route, Routes } from 'react-router-dom'
import { FavoritesProvider } from './hooks/useFavorites'
import Layout from './components/Layout'
import CharactersPage from './pages/CharactersPage'
import CharacterDetailPage from './pages/CharacterDetailPage'
import EpisodesPage from './pages/EpisodesPage'
import EpisodeDetailPage from './pages/EpisodeDetailPage'
import FavoritesPage from './pages/FavoritesPage'

// HashRouter: GitHub Pages no soporta rutas del lado del cliente con BrowserRouter
export default function App() {
  return (
    <FavoritesProvider>
      <HashRouter>
        <Routes>
          <Route element={<Layout />}>
            <Route index element={<CharactersPage />} />
            <Route path="character/:id" element={<CharacterDetailPage />} />
            <Route path="episodes" element={<EpisodesPage />} />
            <Route path="episodes/:id" element={<EpisodeDetailPage />} />
            <Route path="favorites" element={<FavoritesPage />} />
            <Route path="*" element={<p className="state">Página no encontrada.</p>} />
          </Route>
        </Routes>
      </HashRouter>
    </FavoritesProvider>
  )
}
