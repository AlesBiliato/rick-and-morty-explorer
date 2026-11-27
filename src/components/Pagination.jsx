export default function Pagination({ page, pages, onChange }) {
  if (!pages || pages <= 1) return null
  return (
    <nav className="pagination" aria-label="Paginación">
      <button onClick={() => onChange(page - 1)} disabled={page <= 1}>
        ← Anterior
      </button>
      <span>
        Página {page} de {pages}
      </span>
      <button onClick={() => onChange(page + 1)} disabled={page >= pages}>
        Siguiente →
      </button>
    </nav>
  )
}
