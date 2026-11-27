export default function Filters({ name, status, species, onChange }) {
  return (
    <form className="filters" onSubmit={(e) => e.preventDefault()}>
      <input
        type="search"
        placeholder="Buscar por nombre…"
        value={name}
        onChange={(e) => onChange({ name: e.target.value })}
        aria-label="Buscar por nombre"
      />
      <select value={status} onChange={(e) => onChange({ status: e.target.value })} aria-label="Estado">
        <option value="">Todos los estados</option>
        <option value="alive">Alive</option>
        <option value="dead">Dead</option>
        <option value="unknown">Unknown</option>
      </select>
      <input
        type="text"
        placeholder="Especie (Human, Alien…)"
        value={species}
        onChange={(e) => onChange({ species: e.target.value })}
        aria-label="Especie"
      />
    </form>
  )
}
