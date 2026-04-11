import React from "react";
import type { Character } from "../types";

type Props = {
  characters: Character[];
};

export function CharacterList({ characters }: Props) {
  return (
    <div className="characters-grid">
      {characters.map((character) => (
        <article key={character.id} className="character-card">
          <div className="character-image-wrapper">
            <img
              src={character.image}
              alt={character.name}
              className="character-image"
              loading="lazy"
            />
          </div>

          <div className="character-card-body">
            <h3 className="character-name">{character.name}</h3>

            <div className="character-meta">
              <span className="character-meta-badge">{character.species}</span>
              <span className="character-meta-badge secondary">
                {character.status}
              </span>
            </div>
          </div>
        </article>
      ))}
    </div>
  );
}