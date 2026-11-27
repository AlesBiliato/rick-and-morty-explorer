import { useNavigate, useParams } from 'react-router-dom'
import { getCharactersByIds, getEpisode, idFromUrl } from '../api/rickandmorty'
import { useFetch } from '../hooks/useFetch'
import CharacterGrid from '../components/CharacterGrid'
import Spinner from '../components/Spinner'
import ErrorMessage from '../components/ErrorMessage'

export default function EpisodeDetailPage() {
  const { id } = useParams()
  const navigate = useNavigate()

  const { data, loading, error, reload } = useFetch(async (signal) => {
    const episode = await getEpisode(id, signal)
    if (episode.notFound) return { episode }
    const characters = await getCharactersByIds(episode.characters.map(idFromUrl), signal)
    return { episode, characters }
  }, [id])

  return (
    <>
      <button className="back" onClick={() => navigate(-1)}>← Volver</button>
      {loading && <Spinner />}
      {error && <ErrorMessage message={error} onRetry={reload} />}
      {data?.episode.notFound && <div className="state"><p>Episodio no encontrado.</p></div>}
      {data?.characters && (
        <>
          <h1>{data.episode.name}</h1>
          <p className="muted">
            {data.episode.episode} · {data.episode.air_date}
          </p>
          <h2>Personajes ({data.characters.length})</h2>
          <CharacterGrid characters={data.characters} />
        </>
      )}
    </>
  )
}
