import { Link } from 'react-router-dom'
import FavoriteButton from './FavoriteButton'
import StatusBadge from './StatusBadge'

export default function CharacterCard({ character, index = 0 }) {
  return (
    <Link
      to={`/character/${character.id}`}
      className="card"
      style={{ '--i': Math.min(index, 14) }} // escalona la entrada de las tarjetas
    >
      <FavoriteButton id={character.id} />
      <img src={character.image} alt={character.name} loading="lazy" />
      <div className="card-body">
        <h3>{character.name}</h3>
        <StatusBadge status={character.status} />
        <p>{character.species}</p>
      </div>
    </Link>
  )
}
