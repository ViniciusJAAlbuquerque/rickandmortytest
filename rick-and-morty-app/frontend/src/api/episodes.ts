import type {
  EpisodeDetailsResponse,
  EpisodeListResponse,
} from "../types";
import { getToken } from "../lib/auth";

const API_URL = "http://localhost:3001";

function buildHeaders() {
  const token = getToken();

  return {
    "Content-Type": "application/json",
    Authorization: `Bearer ${token}`,
  };
}

export async function fetchEpisodes(name?: string): Promise<EpisodeListResponse> {
  const searchParams = new URLSearchParams();

  if (name) {
    searchParams.set("name", name);
  }

  const queryString = searchParams.toString();
  const url = queryString ? `${API_URL}/episodes?${queryString}` : `${API_URL}/episodes`;

  const response = await fetch(url, {
    headers: buildHeaders(),
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.message || "Erro ao buscar episódios");
  }

  return data;
}

export async function fetchEpisodeDetails(id: string): Promise<EpisodeDetailsResponse> {
  const response = await fetch(`${API_URL}/episodes/${id}`, {
    headers: buildHeaders(),
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.message || "Erro ao buscar detalhes do episódio");
  }

  return data;
}