import { NavLink, Outlet } from 'react-router-dom'
import { useFavorites } from '../hooks/useFavorites'

export default function Layout() {
  const { favorites } = useFavorites()
  return (
    <>
      <header className="header">
        <NavLink to="/" className="logo">
          Rick and Morty <span>Explorer</span>
        </NavLink>
        <nav>
          <NavLink to="/" end>Personajes</NavLink>
          <NavLink to="/episodes">Episodios</NavLink>
          <NavLink to="/favorites">Favoritos ({favorites.length})</NavLink>
        </nav>
      </header>
      <main className="container">
        <Outlet />
      </main>
      <footer className="footer">Datos de rickandmortyapi.com</footer>
    </>
  )
}
