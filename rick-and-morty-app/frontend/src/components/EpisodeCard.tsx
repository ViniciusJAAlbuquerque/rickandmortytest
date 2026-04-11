import { Link } from "react-router-dom";
import type { Episode } from "../types";

type Props = {
  episode: Episode;
};

export function EpisodeCard({ episode }: Props) {
  return (
    <Link to={`/episodes/${episode.id}`} style={{ textDecoration: "none", color: "inherit" }}>
      <div
        style={{
          minWidth: 260,
          padding: 16,
          borderRadius: 12,
          background: "#1f2937",
          color: "#fff",
        }}
      >
        <h3>{episode.name}</h3>
        <p>{episode.episode}</p>
        <small>{episode.air_date}</small>
      </div>
    </Link>
  );
}