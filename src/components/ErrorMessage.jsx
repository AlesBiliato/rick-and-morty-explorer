export default function ErrorMessage({ message }) {
  return (
    <div className="state error" role="alert">
      <p>⚠️ No se pudieron cargar los datos.</p>
      <small>{message}</small>
    </div>
  )
}
