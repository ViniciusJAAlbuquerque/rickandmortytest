import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { fetchEpisodeDetails } from "../api/episodes";
import { CharacterList } from "../components/CharacterList";
import type { EpisodeDetailsResponse } from "../types";

export function EpisodeDetailsPage() {
  const { id } = useParams();
  const [data, setData] = useState<EpisodeDetailsResponse | null>(null);
  const [loading, setLoading] = useState(true);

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

  if (loading) {
    return <div style={{ padding: 24 }}>Carregando...</div>;
  }

  if (!data) {
    return <div style={{ padding: 24 }}>Episódio não encontrado.</div>;
  }

  return (
    <div style={{ padding: 24 }}>
      <Link to="/">{`← Voltar`}</Link>

      <h1>{data.episode.name}</h1>
      <p>
        <strong>Código:</strong> {data.episode.code}
      </p>
      <p>
        <strong>Data de exibição:</strong> {data.episode.air_date}
      </p>

      <h2>Personagens em ordem alfabética</h2>
      <CharacterList characters={data.characters} />
    </div>
  );
}