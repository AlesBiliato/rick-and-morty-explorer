import { getCharactersByIds } from '../api/rickandmorty'
import { useFetch } from '../hooks/useFetch'
import { useFavorites } from '../hooks/useFavorites'
import CharacterGrid from '../components/CharacterGrid'
import Spinner from '../components/Spinner'
import ErrorMessage from '../components/ErrorMessage'

export default function FavoritesPage() {
  const { favorites } = useFavorites()
  // Se carga una sola vez al entrar: así quitar un favorito no hace parpadear la lista
  // eslint-disable-next-line react-hooks/exhaustive-deps
  const { data, loading, error, reload } = useFetch((signal) => getCharactersByIds(favorites, signal), [])

  const visible = data?.filter((c) => favorites.includes(c.id)) ?? []

  return (
    <>
      <h1>Favoritos</h1>
      {loading && favorites.length > 0 && <Spinner />}
      {error && <ErrorMessage message={error} onRetry={reload} />}
      {favorites.length === 0 && (
        <div className="state">
          <p>Aún no tienes favoritos. Pulsa ☆ en un personaje para añadirlo.</p>
        </div>
      )}
      {!loading && !error && visible.length > 0 && <CharacterGrid characters={visible} />}
    </>
  )
}
