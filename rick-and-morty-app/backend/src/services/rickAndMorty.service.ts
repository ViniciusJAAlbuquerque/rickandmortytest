import axios from "axios";
import { sortByName } from "../utils/sort";

const api = axios.create({
  baseURL: "https://rickandmortyapi.com/api",
});

type Episode = {
  id: number;
  name: string;
  air_date: string;
  episode: string;
  characters: string[];
  url: string;
  created: string;
};

type Character = {
  id: number;
  name: string;
  image: string;
  species: string;
  status: string;
};

type EpisodeListResponse = {
  info: {
    count: number;
    pages: number;
    next: string | null;
    prev: string | null;
  };
  results: Episode[];
};

function extractIdsFromUrls(urls: string[]): string {
  return urls
    .map((url) => url.split("/").pop())
    .filter(Boolean)
    .join(",");
}

export async function getEpisodes(params?: { page?: string; name?: string }) {
  const response = await api.get<EpisodeListResponse>("/episode", {
    params: {
      page: params?.page,
      name: params?.name,
    },
  });

  return response.data;
}

export async function getEpisodeDetails(id: string) {
  const episodeResponse = await api.get<Episode>(`/episode/${id}`);
  const episode = episodeResponse.data;

  let characters: Character[] = [];

  if (episode.characters.length > 0) {
    const ids = extractIdsFromUrls(episode.characters);
    const charactersResponse = await api.get<Character[] | Character>(
      `/character/${ids}`
    );

    const data = charactersResponse.data;
    characters = Array.isArray(data) ? data : [data];
    characters = sortByName(characters);
  }

  return {
    episode: {
      id: episode.id,
      name: episode.name,
      air_date: episode.air_date,
      code: episode.episode,
    },
    characters,
  };
}