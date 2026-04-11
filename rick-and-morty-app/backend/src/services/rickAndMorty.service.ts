import axios, { AxiosError } from "axios";
import { sortByName } from "../utils/sort";

const api = axios.create({
  baseURL: "https://rickandmortyapi.com/api",
  timeout: 10000,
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

type EnrichedEpisode = Episode & {
  thumbnail: string | null;
};

type EnrichedEpisodeListResponse = {
  info: EpisodeListResponse["info"];
  results: EnrichedEpisode[];
};

const CACHE_TTL_MS = 60_000;

const episodesCache = new Map<
  string,
  {
    expiresAt: number;
    data: EnrichedEpisodeListResponse;
  }
>();

function extractIdsFromUrls(urls: string[]): string {
  return urls
    .map((url) => url.split("/").pop())
    .filter(Boolean)
    .join(",");
}

function buildEpisodesCacheKey(params?: { page?: string; name?: string }) {
  return JSON.stringify({
    page: params?.page ?? "",
    name: params?.name ?? "",
  });
}

function getCachedEpisodes(params?: { page?: string; name?: string }) {
  const key = buildEpisodesCacheKey(params);
  const cached = episodesCache.get(key);

  if (!cached) return null;
  if (Date.now() > cached.expiresAt) {
    episodesCache.delete(key);
    return null;
  }

  return cached.data;
}

function setCachedEpisodes(
  params: { page?: string; name?: string } | undefined,
  data: EnrichedEpisodeListResponse
) {
  const key = buildEpisodesCacheKey(params);

  episodesCache.set(key, {
    expiresAt: Date.now() + CACHE_TTL_MS,
    data,
  });
}

function isAxios429(error: unknown) {
  return axios.isAxiosError(error) && error.response?.status === 429;
}

async function getCharacterThumbnailsForEpisodes(
  episodes: Episode[]
): Promise<Map<number, string>> {
  const firstCharacterIds = episodes
    .map((episode) => episode.characters?.[0]?.split("/").pop())
    .filter((id): id is string => Boolean(id));

  const uniqueIds = [...new Set(firstCharacterIds)];

  if (uniqueIds.length === 0) {
    return new Map();
  }

  const response = await api.get<Character | Character[]>(
    `/character/${uniqueIds.join(",")}`
  );

  const characters = Array.isArray(response.data)
    ? response.data
    : [response.data];

  return new Map(characters.map((character) => [character.id, character.image]));
}

export async function getEpisodes(params?: {
  page?: string;
  name?: string;
}): Promise<EnrichedEpisodeListResponse> {
  const cached = getCachedEpisodes(params);
  if (cached) return cached;

  try {
    const response = await api.get<EpisodeListResponse>("/episode", {
      params: {
        page: params?.page,
        name: params?.name,
      },
    });

    let thumbnailsMap = new Map<number, string>();

    try {
      thumbnailsMap = await getCharacterThumbnailsForEpisodes(response.data.results);
    } catch (thumbnailError) {
      if (!isAxios429(thumbnailError)) {
        console.error("Erro ao buscar thumbnails dos episódios:", thumbnailError);
      }
    }

    const enrichedResults: EnrichedEpisode[] = response.data.results.map((episode) => {
      const firstCharacterId = Number(episode.characters?.[0]?.split("/").pop());
      const thumbnail = Number.isNaN(firstCharacterId)
        ? null
        : thumbnailsMap.get(firstCharacterId) ?? null;

      return {
        ...episode,
        thumbnail,
      };
    });

    const finalData: EnrichedEpisodeListResponse = {
      ...response.data,
      results: enrichedResults,
    };

    setCachedEpisodes(params, finalData);

    return finalData;
  } catch (error) {
    if (isAxios429(error)) {
      const stale = getCachedEpisodes(params);
      if (stale) return stale;

      const axiosError = error as AxiosError<any>;
      const retryAfter =
        axiosError.response?.headers?.["retry-after"] ??
        axiosError.response?.data?.retry_after ??
        30;

      throw new Error(
        `A API externa limitou temporariamente as requisições. Tente novamente em cerca de ${retryAfter} segundos.`
      );
    }

    throw error;
  }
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