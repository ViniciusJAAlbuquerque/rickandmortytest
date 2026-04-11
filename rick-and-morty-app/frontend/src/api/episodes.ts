import type {
  EpisodeDetailsResponse,
  EpisodeListResponse,
} from "../types";

const API_URL = "http://localhost:3001";

export async function fetchEpisodes(name?: string): Promise<EpisodeListResponse> {
  const searchParams = new URLSearchParams();

  if (name) {
    searchParams.set("name", name);
  }

  const response = await fetch(`${API_URL}/episodes?${searchParams.toString()}`);

  if (!response.ok) {
    throw new Error("Erro ao buscar episódios");
  }

  return response.json();
}

export async function fetchEpisodeDetails(
  id: string
): Promise<EpisodeDetailsResponse> {
  const response = await fetch(`${API_URL}/episodes/${id}`);

  if (!response.ok) {
    throw new Error("Erro ao buscar detalhes do episódio");
  }

  return response.json();
}