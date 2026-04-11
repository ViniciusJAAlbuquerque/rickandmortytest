import React, { useEffect, useMemo, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { fetchEpisodeDetails } from "../api/episodes";
import { CharacterList } from "../components/CharacterList";
import type { Character, EpisodeDetailsResponse } from "../types";

type CharacterSortField = "name" | "species" | "status";
type SortDirection = "asc" | "desc";

function EpisodeDetailsSkeleton() {
  return (
    <div className="admin-page">
      <div className="details-topbar">
        <div className="skeleton skeleton-back-button" />
      </div>

      <div className="details-hero-card">
        <div className="details-hero-content">
          <div className="skeleton skeleton-hero-title" />
          <div className="skeleton skeleton-hero-subtitle" />
        </div>

        <div className="details-badges-row">
          <div className="skeleton skeleton-badge" />
          <div className="skeleton skeleton-badge" />
        </div>
      </div>

      <div className="details-info-grid">
        <div className="details-info-card">
          <div className="skeleton skeleton-card-title" />
          <div className="skeleton skeleton-card-line" />
          <div className="skeleton skeleton-card-line" />
        </div>

        <div className="details-info-card">
          <div className="skeleton skeleton-card-title" />
          <div className="skeleton skeleton-card-line" />
          <div className="skeleton skeleton-card-line" />
        </div>
      </div>

      <div className="toolbar-card">
        <div className="skeleton skeleton-card-line" />
      </div>

      <div className="details-section">
        <div className="skeleton skeleton-section-title" />
        <div className="characters-grid">
          {Array.from({ length: 6 }).map((_, index) => (
            <div key={index} className="character-card skeleton-card">
              <div className="skeleton skeleton-image" />
              <div className="skeleton-content">
                <div className="skeleton skeleton-title" />
                <div className="skeleton skeleton-subtitle" />
                <div className="skeleton skeleton-row" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export function EpisodeDetailsPage() {
  const { id } = useParams();
  const [data, setData] = useState<EpisodeDetailsResponse | null>(null);
  const [loading, setLoading] = useState(true);

  const [characterFilter, setCharacterFilter] = useState("");
  const [sortField, setSortField] = useState<CharacterSortField>("name");
  const [sortDirection, setSortDirection] = useState<SortDirection>("asc");

  useEffect(() => {
    let ignore = false;

    async function loadEpisodeDetails() {
      if (!id) return;

      try {
        setLoading(true);
        const response = await fetchEpisodeDetails(id);

        if (!ignore) {
          setData(response);
        }
      } catch (error) {
        console.error("Erro ao buscar detalhes do episódio:", error);
      } finally {
        if (!ignore) {
          setLoading(false);
        }
      }
    }

    loadEpisodeDetails();

    return () => {
      ignore = true;
    };
  }, [id]);

  function handleSort(field: CharacterSortField) {
    if (sortField === field) {
      setSortDirection((prev) => (prev === "asc" ? "desc" : "asc"));
      return;
    }

    setSortField(field);
    setSortDirection("asc");
  }

  const filteredAndSortedCharacters = useMemo(() => {
    const characters = data?.characters ?? [];
    const normalizedFilter = characterFilter.trim().toLowerCase();

    const filtered = characters.filter((character) =>
      character.name.toLowerCase().includes(normalizedFilter)
    );

    return [...filtered].sort((a: Character, b: Character) => {
      let comparison = 0;

      if (sortField === "name") {
        comparison = a.name.localeCompare(b.name);
      }

      if (sortField === "species") {
        comparison = a.species.localeCompare(b.species);

        if (comparison === 0) {
          comparison = a.name.localeCompare(b.name);
        }
      }

      if (sortField === "status") {
        comparison = a.status.localeCompare(b.status);

        if (comparison === 0) {
          comparison = a.name.localeCompare(b.name);
        }
      }

      return sortDirection === "asc" ? comparison : -comparison;
    });
  }, [characterFilter, data?.characters, sortDirection, sortField]);

  if (loading) {
    return <EpisodeDetailsSkeleton />;
  }

  if (!data) {
    return (
      <div className="admin-page">
        <div className="details-empty-state">
          <Link to="/" className="back-link">
            ← Voltar
          </Link>

          <div className="state-card">Episódio não encontrado.</div>
        </div>
      </div>
    );
  }

  return (
    <div className="admin-page">
      <div className="details-topbar">
        <Link to="/" className="back-link">
          ← Voltar para episódios
        </Link>
      </div>

      <section className="details-hero-card">
        <div className="details-hero-content">
          <p className="details-eyebrow">Detalhes do episódio</p>
          <h1 className="details-title">{data.episode.name}</h1>
          <p className="details-description">
            Visualize os personagens deste episódio, filtre por nome e organize a listagem por diferentes critérios.
          </p>
        </div>

        <div className="details-badges-row">
          <span className="episode-badge">{data.episode.code}</span>
          <span className="details-date-badge">{data.episode.air_date}</span>
        </div>
      </section>

      <section className="details-info-grid">
        <article className="details-info-card">
          <h2 className="details-card-title">Informações gerais</h2>

          <div className="details-meta-list">
            <div className="details-meta-row">
              <span className="details-meta-label">Nome</span>
              <span className="details-meta-value">{data.episode.name}</span>
            </div>

            <div className="details-meta-row">
              <span className="details-meta-label">Código</span>
              <span className="details-meta-value">{data.episode.code}</span>
            </div>

            <div className="details-meta-row">
              <span className="details-meta-label">Data de exibição</span>
              <span className="details-meta-value">{data.episode.air_date}</span>
            </div>
          </div>
        </article>

        <article className="details-info-card">
          <h2 className="details-card-title">Resumo</h2>

          <div className="details-summary-box">
            <span className="details-summary-number">
              {filteredAndSortedCharacters.length}
            </span>
            <span className="details-summary-label">
              personagem(ns) exibido(s)
            </span>
          </div>

          <p className="details-summary-text">
            Total no episódio: {data.characters.length}. A lista abaixo pode ser filtrada e ordenada.
          </p>
        </article>
      </section>

      <section className="toolbar-card">
        <div className="toolbar-left">
          <input
            type="text"
            placeholder="Filtrar personagens pelo nome"
            value={characterFilter}
            onChange={(e) => setCharacterFilter(e.target.value)}
            className="filter-input"
          />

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
              className={`sort-chip ${sortField === "species" ? "active" : ""}`}
              onClick={() => handleSort("species")}
            >
              Espécie
            </button>

            <button
              type="button"
              className={`sort-chip ${sortField === "status" ? "active" : ""}`}
              onClick={() => handleSort("status")}
            >
              Status
            </button>
          </div>
        </div>

        <div className="toolbar-right">
          <span className="results-count">
            {filteredAndSortedCharacters.length} personagem(ns)
          </span>
          <span className="direction-badge">
            {sortDirection === "asc" ? "Ascendente" : "Descendente"}
          </span>
        </div>
      </section>

      <section className="details-section">
        <div className="details-section-header">
          <h2 className="details-section-title">Personagens</h2>
          <span className="direction-badge">Lista refinada</span>
        </div>

        {filteredAndSortedCharacters.length === 0 ? (
          <div className="state-card">
            Nenhum personagem encontrado para esse filtro.
          </div>
        ) : (
          <CharacterList characters={filteredAndSortedCharacters} />
        )}
      </section>
    </div>
  );
}