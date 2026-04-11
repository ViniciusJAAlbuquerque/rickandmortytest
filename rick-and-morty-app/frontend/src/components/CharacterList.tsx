import type { Character } from "../types";

type Props = {
  characters: Character[];
};

export function CharacterList({ characters }: Props) {
  return (
    <div
      style={{
        display: "grid",
        gridTemplateColumns: "repeat(auto-fill, minmax(220px, 1fr))",
        gap: 16,
      }}
    >
      {characters.map((character) => (
        <div
          key={character.id}
          style={{
            background: "#1f2937",
            color: "#fff",
            borderRadius: 12,
            padding: 12,
          }}
        >
          <img
            src={character.image}
            alt={character.name}
            style={{ width: "100%", borderRadius: 8 }}
          />
          <h3>{character.name}</h3>
          <p>{character.species}</p>
          <small>{character.status}</small>
        </div>
      ))}
    </div>
  );
}