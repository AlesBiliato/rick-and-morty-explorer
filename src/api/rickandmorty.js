const BASE_URL = 'https://rickandmortyapi.com/api'

const wait = (ms) => new Promise((r) => setTimeout(r, ms))

// Reintenta ante fallos puntuales de red (la API pública a veces corta la conexión)
async function request(path, signal, retries = 2) {
  try {
    return await requestOnce(path, signal)
  } catch (err) {
    if (err.name === 'AbortError' || retries === 0) throw err
    await wait(600)
    if (signal?.aborted) throw new DOMException('Aborted', 'AbortError')
    return request(path, signal, retries - 1)
  }
}

async function requestOnce(path, signal) {
  const res = await fetch(`${BASE_URL}${path}`, { signal })
  if (res.status === 404) {
    // La API devuelve 404 cuando no hay resultados para los filtros
    return { notFound: true }
  }
  if (!res.ok) {
    throw new Error(`Error ${res.status} al consultar la API`)
  }
  return res.json()
}

export function getCharacters({ page = 1, name = '', status = '', species = '' }, signal) {
  const params = new URLSearchParams({ page })
  if (name) params.set('name', name)
  if (status) params.set('status', status)
  if (species) params.set('species', species)
  return request(`/character?${params}`, signal)
}

export function getCharacter(id, signal) {
  return request(`/character/${id}`, signal)
}

export function getEpisodes(page = 1, signal) {
  return request(`/episode?page=${page}`, signal)
}

export function getEpisode(id, signal) {
  return request(`/episode/${id}`, signal)
}

// Acepta ids sueltos y siempre devuelve un array
export async function getCharactersByIds(ids, signal) {
  if (!ids.length) return []
  const data = await request(`/character/${ids.join(',')}`, signal)
  return Array.isArray(data) ? data : [data]
}

export const idFromUrl = (url) => url.split('/').pop()
