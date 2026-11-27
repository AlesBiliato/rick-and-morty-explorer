import { useFavorites } from '../hooks/useFavorites'

export default function FavoriteButton({ id }) {
  const { isFavorite, toggleFavorite } = useFavorites()
  const active = isFavorite(id)
  return (
    <button
      className={`fav-btn ${active ? 'active' : ''}`}
      aria-pressed={active}
      aria-label={active ? 'Quitar de favoritos' : 'Añadir a favoritos'}
      onClick={(e) => {
        e.preventDefault() // la tarjeta es un enlace
        e.stopPropagation()
        toggleFavorite(id)
      }}
    >
      {active ? '★' : '☆'}
    </button>
  )
}
