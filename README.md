# Rick and Morty Explorer

Aplicación React que consume [rickandmortyapi.com](https://rickandmortyapi.com/) para explorar personajes y episodios.

## Funcionalidades
- Listado de personajes con búsqueda por nombre y filtros por estado y especie (guardados en la URL).
- Detalle de personaje: origen, ubicación y episodios en los que aparece.
- Episodios y su reparto, con enlace al detalle de cada personaje.
- Favoritos persistidos en `localStorage`.
- Paginación, estados de carga y error, diseño responsive.

## Desarrollo
```bash
npm install
npm run dev
```

## Despliegue en GitHub Pages
```bash
npm run deploy
```
Publica la carpeta `dist` en la rama `gh-pages`. Después, en GitHub: Settings → Pages → Branch `gh-pages`.

## Estructura
`src/api` (llamadas), `src/hooks` (useFetch, useFavorites, useDebounce), `src/components`, `src/pages`.
