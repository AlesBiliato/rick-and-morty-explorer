import { useSearchParams } from 'react-router-dom'
import { useEffect, useState } from 'react'
import { getCharacters } from '../api/rickandmorty'
import { useFetch } from '../hooks/useFetch'
import { useDebounce } from '../hooks/useDebounce'
import Filters from '../components/Filters'
import CharacterGrid from '../components/CharacterGrid'
import Pagination from '../components/Pagination'
import Spinner from '../components/Spinner'
import ErrorMessage from '../components/ErrorMessage'

export default function CharactersPage() {
  // Los filtros viven en la URL: se conservan al volver desde el detalle
  const [params, setParams] = useSearchParams()
  const status = params.get('status') ?? ''
  const species = params.get('species') ?? ''
  const page = Number(params.get('page')) || 1
  const urlName = params.get('name') ?? ''

  const [name, setName] = useState(urlName)
  const [speciesInput, setSpeciesInput] = useState(species)
  const debouncedName = useDebounce(name)
  const debouncedSpecies = useDebounce(speciesInput)

  const update = (changes, resetPage = true) => {
    const next = new URLSearchParams(params)
    Object.entries(changes).forEach(([k, v]) => (v ? next.set(k, v) : next.delete(k)))
    if (resetPage) next.delete('page')
    setParams(next, { replace: true })
  }

  // Si la URL cambia desde fuera (logo, menú, botón atrás), refleja el valor en los inputs.
  // Si el cambio viene de lo que el usuario escribió, urlName === debounced y no se toca.
  useEffect(() => {
    if (urlName !== debouncedName) setName(urlName)
    if (species !== debouncedSpecies) setSpeciesInput(species)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [urlName, species])

  // Sincroniza los inputs debounced con la URL
  useEffect(() => {
    if (debouncedName !== urlName || debouncedSpecies !== species) {
      update({ name: debouncedName, species: debouncedSpecies })
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [debouncedName, debouncedSpecies])

  const { data, loading, error, reload } = useFetch(
    (signal) => getCharacters({ page, name: urlName, status, species }, signal),
    [page, urlName, status, species],
  )

  const handleFilters = (changes) => {
    if ('name' in changes) setName(changes.name)
    if ('species' in changes) setSpeciesInput(changes.species)
    if ('status' in changes) update({ status: changes.status })
  }

  return (
    <>
      <h1>Personajes</h1>
      <Filters name={name} status={status} species={speciesInput} onChange={handleFilters} />
      {loading && <Spinner />}
      {error && <ErrorMessage message={error} onRetry={reload} />}
      {!loading && !error && data?.notFound && (
        <div className="state">
          <p>No se encontraron personajes con esos filtros 🛸</p>
        </div>
      )}
      {!loading && !error && data?.results && (
        <>
          <CharacterGrid characters={data.results} />
          <Pagination
            page={page}
            pages={data.info.pages}
            onChange={(p) => {
              update({ page: p > 1 ? String(p) : '' }, false)
              window.scrollTo({ top: 0, behavior: 'smooth' })
            }}
          />
        </>
      )}
    </>
  )
}
