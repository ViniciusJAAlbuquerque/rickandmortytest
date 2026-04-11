import React, { useState } from "react";
import { Link } from "react-router-dom";
import type { Episode } from "../types";

type Props = {
  episode: Episode;
};

function parseEpisodeCode(code: string) {
  const match = code.match(/S(\d+)E(\d+)/i);

  return {
    season: match ? Number(match[1]) : 0,
    episodeNumber: match ? Number(match[2]) : 0,
  };
}

export function EpisodeCard({ episode }: Props) {
  const parsed = parseEpisodeCode(episode.episode);
  const [imageError, setImageError] = useState(false);

  const showImage = Boolean(episode.thumbnail) && !imageError;

  return (
    <Link to={`/episodes/${episode.id}`} className="episode-card-link">
      <article className="episode-card">
        <div className="episode-image-wrapper">
          {showImage ? (
            <img
              src={episode.thumbnail!}
              alt={episode.name}
              className="episode-image"
              loading="lazy"
              onError={() => setImageError(true)}
            />
          ) : (
            <div className="episode-image-fallback">
              <span className="episode-image-code">{episode.episode}</span>
            </div>
          )}
        </div>

        <div className="episode-card-header">
          <div>
            <h3 className="episode-card-title">{episode.name}</h3>
            <p className="episode-card-subtitle">{episode.air_date}</p>
          </div>

          <span className="episode-badge">{episode.episode}</span>
        </div>

        <div className="episode-card-body">
          <div className="episode-meta-row">
            <span className="episode-meta-label">Season</span>
            <span className="episode-meta-value">{parsed.season}</span>
          </div>

          <div className="episode-meta-row">
            <span className="episode-meta-label">Episode</span>
            <span className="episode-meta-value">{parsed.episodeNumber}</span>
          </div>
        </div>

        <div className="episode-card-footer">
          <span className="details-button">Ver detalhes</span>
        </div>
      </article>
    </Link>
  );
}