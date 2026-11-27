export default function ErrorMessage({ message, onRetry }) {
  return (
    <div className="state error" role="alert">
      <p>⚠️ No se pudieron cargar los datos.</p>
      <p className="hint">{message}</p>
      {onRetry && (
        <button className="retry" onClick={onRetry}>
          Reintentar
        </button>
      )}
    </div>
  )
}
