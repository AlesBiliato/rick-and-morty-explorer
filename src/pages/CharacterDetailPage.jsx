import { Link, useNavigate, useParams } from 'react-router-dom'
import { getCharacter, idFromUrl } from '../api/rickandmorty'
import { useFetch } from '../hooks/useFetch'
import FavoriteButton from '../components/FavoriteButton'
import StatusBadge from '../components/StatusBadge'
import Spinner from '../components/Spinner'
import ErrorMessage from '../components/ErrorMessage'

export default function CharacterDetailPage() {
  const { id } = useParams()
  const navigate = useNavigate()
  const { data: c, loading, error, reload } = useFetch((signal) => getCharacter(id, signal), [id])

  return (
    <>
      <button className="back" onClick={() => navigate(-1)}>← Volver</button>
      {loading && <Spinner />}
      {error && <ErrorMessage message={error} onRetry={reload} />}
      {c?.notFound && <div className="state"><p>Personaje no encontrado.</p></div>}
      {c && !c.notFound && (
        <article className="detail">
          <div className="detail-img">
            <FavoriteButton id={c.id} />
            <img src={c.image} alt={c.name} />
          </div>
          <div className="detail-info">
            <h1>{c.name}</h1>
            <StatusBadge status={c.status} />
            <dl>
              <dt>Especie</dt><dd>{c.species}{c.type && ` (${c.type})`}</dd>
              <dt>Género</dt><dd>{c.gender}</dd>
              <dt>Origen</dt><dd>{c.origin.name}</dd>
              <dt>Última ubicación</dt><dd>{c.location.name}</dd>
            </dl>
            <h2>Episodios ({c.episode.length})</h2>
            <ul className="chips">
              {c.episode.map((url) => {
                const epId = idFromUrl(url)
                return (
                  <li key={epId}>
                    <Link to={`/episodes/${epId}`}>Ep. {epId}</Link>
                  </li>
                )
              })}
            </ul>
          </div>
        </article>
      )}
    </>
  )
}
