import type { Episode } from "../types";
import { EpisodeCard } from "./EpisodeCard";

type Props = {
  episodes: Episode[];
};

export function EpisodeCarousel({ episodes }: Props) {
  return (
    <div
      style={{
        display: "flex",
        gap: 16,
        overflowX: "auto",
        paddingBottom: 12,
      }}
    >
      {episodes.map((episode) => (
        <EpisodeCard key={episode.id} episode={episode} />
      ))}
    </div>
  );
}