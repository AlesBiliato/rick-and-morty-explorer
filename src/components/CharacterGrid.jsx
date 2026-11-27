import CharacterCard from './CharacterCard'

export default function CharacterGrid({ characters }) {
  return (
    <div className="grid">
      {characters.map((c, i) => (
        <CharacterCard key={c.id} character={c} index={i} />
      ))}
    </div>
  )
}
