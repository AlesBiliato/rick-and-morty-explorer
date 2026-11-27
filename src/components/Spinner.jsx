export default function Spinner({ text = 'Cargando…' }) {
  return (
    <div className="state" role="status">
      <div className="spinner" />
      <p>{text}</p>
    </div>
  )
}
