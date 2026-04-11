export type Episode = {
  id: number;
  name: string;
  air_date: string;
  episode: string;
  thumbnail?: string | null;
};

export type EpisodeListResponse = {
  info: {
    count: number;
    pages: number;
    next: string | null;
    prev: string | null;
  };
  results: Episode[];
};

export type Character = {
  id: number;
  name: string;
  image: string;
  species: string;
  status: string;
};

export type EpisodeDetailsResponse = {
  episode: {
    id: number;
    name: string;
    air_date: string;
    code: string;
  };
  characters: Character[];
};