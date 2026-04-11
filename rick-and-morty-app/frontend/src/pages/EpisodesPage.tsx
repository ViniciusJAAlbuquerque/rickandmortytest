import React, { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import { fetchEpisodes } from "../api/episodes";
import { EpisodeCard } from "../components/EpisodeCard";
import { FilterBar } from "../components/FilterBar";
import { logout } from "../lib/auth";
import type { Episode } from "../types";

type SortField = "name" | "air_date" | "season" | "episodeNumber";
type SortDirection = "asc" | "desc";

function parseEpisodeCode(code: string) {
  const match = code.match(/S(\d+)E(\d+)/i);

  return {
    season: match ? Number(match[1]) : 0,
    episodeNumber: match ? Number(match[2]) : 0,
  };
}

function parseAirDate(date: string) {
  const parsed = new Date(date);
  return Number.isNaN(parsed.getTime()) ? 0 : parsed.getTime();
}

function EpisodeCardSkeleton() {
  return (
    <div className="episode-card skeleton-card">
      <div className="skeleton skeleton-image" />
      <div className="skeleton-content">
        <div className="skeleton skeleton-title" />
        <div className="skeleton skeleton-subtitle" />
        <div className="skeleton skeleton-row" />
        <div className="skeleton skeleton-row" />
        <div className="skeleton skeleton-button" />
      </div>
    </div>
  );
}

export function EpisodesPage() {
  const navigate = useNavigate();

  const [episodes, setEpisodes] = useState<Episode[]>([]);
  const [filter, setFilter] = useState("");
  const [loading, setLoading] = useState(true);
  const [errorMessage, setErrorMessage] = useState("");
  const [sortField, setSortField] = useState<SortField>("air_date");
  const [sortDirection, setSortDirection] = useState<SortDirection>("asc");

  useEffect(() => {
    let ignore = false;

    async function loadEpisodes() {
      try {
        setLoading(true);
        setErrorMessage("");

        const data = await fetchEpisodes(filter);

        if (!ignore) {
          setEpisodes(data.results ?? []);
        }
      } catch (error) {
        console.error("Erro ao buscar episódios:", error);

        if (!ignore) {
          setEpisodes([]);
          setErrorMessage(
            error instanceof Error
              ? error.message
              : "Não foi possível carregar os episódios."
          );
        }
      } finally {
        if (!ignore) {
          setLoading(false);
        }
      }
    }

    loadEpisodes();

    return () => {
      ignore = true;
    };
  }, [filter]);

  function handleSort(field: SortField) {
    if (sortField === field) {
      setSortDirection((prev) => (prev === "asc" ? "desc" : "asc"));
      return;
    }

    setSortField(field);
    setSortDirection("asc");
  }

  function handleLogout() {
    logout();
    navigate("/login", { replace: true });
  }

  const sortedEpisodes = useMemo(() => {
    const sorted = [...episodes].sort((a, b) => {
      let comparison = 0;

      if (sortField === "name") {
        comparison = a.name.localeCompare(b.name);
      }

      if (sortField === "air_date") {
        comparison = parseAirDate(a.air_date) - parseAirDate(b.air_date);
      }

      if (sortField === "season") {
        const aParsed = parseEpisodeCode(a.episode);
        const bParsed = parseEpisodeCode(b.episode);

        comparison = aParsed.season - bParsed.season;

        if (comparison === 0) {
          comparison = aParsed.episodeNumber - bParsed.episodeNumber;
        }
      }

      if (sortField === "episodeNumber") {
        const aParsed = parseEpisodeCode(a.episode);
        const bParsed = parseEpisodeCode(b.episode);

        comparison = aParsed.episodeNumber - bParsed.episodeNumber;

        if (comparison === 0) {
          comparison = aParsed.season - bParsed.season;
        }
      }

      return sortDirection === "asc" ? comparison : -comparison;
    });

    return sorted;
  }, [episodes, sortDirection, sortField]);

  return (
    <div className="admin-page">
      <div className="admin-page-header">
        <div>
          <h1 className="admin-page-title">Episódios</h1>
          <p className="admin-page-description">
            Visualize, filtre e organize os episódios da série.
          </p>
        </div>

        <button
          type="button"
          className="logout-button"
          onClick={handleLogout}
        >
          Sair
        </button>
      </div>

      <FilterBar value={filter} onChange={setFilter} />

      <div className="toolbar-card">
        <div className="toolbar-left">
          <span className="toolbar-label">Ordenar por:</span>

          <div className="sort-group">
            <button
              type="button"
              className={`sort-chip ${sortField === "name" ? "active" : ""}`}
              onClick={() => handleSort("name")}
            >
              Nome
            </button>

            <button
              type="button"
              className={`sort-chip ${sortField === "air_date" ? "active" : ""}`}
              onClick={() => handleSort("air_date")}
            >
              Data
            </button>

            <button
              type="button"
              className={`sort-chip ${sortField === "season" ? "active" : ""}`}
              onClick={() => handleSort("season")}
            >
              Season
            </button>

            <button
              type="button"
              className={`sort-chip ${
                sortField === "episodeNumber" ? "active" : ""
              }`}
              onClick={() => handleSort("episodeNumber")}
            >
              Episódio
            </button>
          </div>
        </div>

        <div className="toolbar-right">
          <span className="results-count">
            {sortedEpisodes.length} episódio(s)
          </span>

          <span className="direction-badge">
            {sortDirection === "asc" ? "Ascendente" : "Descendente"}
          </span>
        </div>
      </div>

      {loading ? (
        <div className="episodes-grid">
          {Array.from({ length: 8 }).map((_, index) => (
            <EpisodeCardSkeleton key={index} />
          ))}
        </div>
      ) : errorMessage ? (
        <div className="state-card">{errorMessage}</div>
      ) : sortedEpisodes.length === 0 ? (
        <div className="state-card">Nenhum episódio encontrado.</div>
      ) : (
        <div className="episodes-grid">
          {sortedEpisodes.map((episode) => (
            <EpisodeCard key={episode.id} episode={episode} />
          ))}
        </div>
      )}
    </div>
  );
}