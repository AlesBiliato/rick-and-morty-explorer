export default function ErrorMessage({ message, onRetry }) {
  return (
    <div className="state error" role="alert">
      <p>⚠️ No se pudieron cargar los datos.</p>
      <p className="hint">
        La API de Rick and Morty limita las peticiones seguidas. Espera unos segundos e inténtalo de nuevo.
      </p>
      {onRetry && (
        <button className="retry" onClick={onRetry}>
          Reintentar
        </button>
      )}
      <small>{message}</small>
    </div>
  )
}
