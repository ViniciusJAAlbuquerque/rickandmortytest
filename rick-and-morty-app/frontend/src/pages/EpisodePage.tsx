import { useEffect, useState } from "react";
import { fetchEpisodes } from "../api/episodes";
import { EpisodeCarousel } from "../components/EpisodeCarousel";
import { FilterBar } from "../components/FilterBar";
import type { Episode } from "../types";

export function EpisodesPage() {
  const [episodes, setEpisodes] = useState<Episode[]>([]);
  const [filter, setFilter] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let ignore = false;

    async function loadEpisodes() {
      try {
        setLoading(true);
        const data = await fetchEpisodes(filter);
        if (!ignore) {
          setEpisodes(data.results);
        }
      } catch (error) {
        if (!ignore) {
          setEpisodes([]);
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

  return (
    <div style={{ padding: 24 }}>
      <h1>Lista de Episódios</h1>
      <FilterBar value={filter} onChange={setFilter} />

      {loading ? (
        <p>Carregando...</p>
      ) : episodes.length === 0 ? (
        <p>Nenhum episódio encontrado.</p>
      ) : (
        <EpisodeCarousel episodes={episodes} />
      )}
    </div>
  );
}