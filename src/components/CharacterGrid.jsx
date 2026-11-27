import CharacterCard from './CharacterCard'

export default function CharacterGrid({ characters }) {
  return (
    <div className="grid">
      {characters.map((c) => (
        <CharacterCard key={c.id} character={c} />
      ))}
    </div>
  )
}
