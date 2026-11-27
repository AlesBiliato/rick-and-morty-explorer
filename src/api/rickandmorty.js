const BASE_URL = 'https://rickandmortyapi.com/api'

/*
 * La API pública limita a ~18 peticiones en pocos segundos y responde 429 SIN cabeceras
 * CORS, así que el navegador lo muestra como "Failed to fetch". Para no llegar al límite:
 *  - caché de respuestas (memoria + sessionStorage): repetir una consulta no gasta peticiones
 *  - peticiones idénticas simultáneas comparten una sola llamada
 *  - reintentos espaciados (> Retry-After de 2 s) en vez de ráfagas
 */
const CACHE_TTL = 5 * 60 * 1000
const RETRY_DELAYS = [2500, 5000]

const cache = new Map() // path -> { t, data }
const inflight = new Map() // path -> Promise

const wait = (ms) => new Promise((r) => setTimeout(r, ms))
const abortError = () => new DOMException('Aborted', 'AbortError')

function readCache(path) {
  let hit = cache.get(path)
  if (!hit) {
    try {
      hit = JSON.parse(sessionStorage.getItem(`rm:${path}`))
    } catch {
      hit = null
    }
  }
  if (hit && Date.now() - hit.t < CACHE_TTL) {
    cache.set(path, hit)
    return hit.data
  }
  return undefined
}

function writeCache(path, data) {
  const entry = { t: Date.now(), data }
  cache.set(path, entry)
  try {
    sessionStorage.setItem(`rm:${path}`, JSON.stringify(entry))
  } catch {
    // cuota llena o sessionStorage no disponible: basta con la caché en memoria
  }
}

async function fetchOnce(path, signal) {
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

async function fetchWithRetry(path, signal) {
  for (let attempt = 0; ; attempt++) {
    try {
      return await fetchOnce(path, signal)
    } catch (err) {
      if (signal.aborted) throw abortError()
      if (attempt >= RETRY_DELAYS.length) throw err
      await wait(RETRY_DELAYS[attempt])
      if (signal.aborted) throw abortError()
    }
  }
}

function request(path, signal) {
  if (signal?.aborted) return Promise.reject(abortError())

  const cached = readCache(path)
  if (cached !== undefined) return Promise.resolve(cached)

  // Peticiones idénticas comparten una llamada. Se cancela (con sus reintentos)
  // cuando ningún consumidor la espera ya, p. ej. si el usuario cambió de página.
  let entry = inflight.get(path)
  if (!entry) {
    const controller = new AbortController()
    entry = { subscribers: 0, controller }
    entry.promise = fetchWithRetry(path, controller.signal)
      .then((data) => {
        writeCache(path, data)
        return data
      })
      .finally(() => {
        if (inflight.get(path) === entry) inflight.delete(path)
      })
    inflight.set(path, entry)
  }

  entry.subscribers++
  return new Promise((resolve, reject) => {
    signal?.addEventListener(
      'abort',
      () => {
        reject(abortError())
        if (--entry.subscribers === 0) {
          if (inflight.get(path) === entry) inflight.delete(path)
          entry.controller.abort()
        }
      },
      { once: true },
    )
    entry.promise.then(resolve, reject)
  })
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
