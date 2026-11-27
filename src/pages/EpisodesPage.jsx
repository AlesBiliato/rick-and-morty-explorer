import { Link, useSearchParams } from 'react-router-dom'
import { getEpisodes } from '../api/rickandmorty'
import { useFetch } from '../hooks/useFetch'
import Pagination from '../components/Pagination'
import Spinner from '../components/Spinner'
import ErrorMessage from '../components/ErrorMessage'

export default function EpisodesPage() {
  const [params, setParams] = useSearchParams()
  const page = Number(params.get('page')) || 1
  const { data, loading, error, reload } = useFetch((signal) => getEpisodes(page, signal), [page])

  return (
    <>
      <h1>Episodios</h1>
      {loading && <Spinner />}
      {error && <ErrorMessage message={error} onRetry={reload} />}
      {data?.results && (
        <>
          <ul className="episode-list">
            {data.results.map((ep, i) => (
              <li key={ep.id} style={{ '--i': i }}>
                <Link to={`/episodes/${ep.id}`}>
                  <strong>{ep.episode}</strong>
                  <span>{ep.name}</span>
                  <small>{ep.air_date}</small>
                </Link>
              </li>
            ))}
          </ul>
          <Pagination
            page={page}
            pages={data.info.pages}
            onChange={(p) => setParams({ page: String(p) })}
          />
        </>
      )}
    </>
  )
}
