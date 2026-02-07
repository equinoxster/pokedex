import { Cache } from "./pokecache.js";

export class PokeAPI {
  private static readonly baseURL = "https://pokeapi.co/api/v2";
  private cache: Cache;

  constructor(cache?: Cache) {
    // Default cache interval: 60 seconds
    this.cache = cache ?? new Cache(60_000);
  }

  async fetchLocations(pageURL?: string): Promise<ShallowLocations> {
    const url = pageURL ?? `${PokeAPI.baseURL}/location-area?limit=20&offset=0`;

    // Try cache first
    const cached = this.cache.get<ShallowLocations>(url);
    if (cached) return cached;

    const res = await fetch(url);
    if (!res.ok) {
      throw new Error(`Failed to fetch locations: ${res.status} ${res.statusText}`);
    }
    const data = (await res.json()) as ShallowLocations;
    // Cache successful response
    this.cache.add(url, data);
    // Normalize next/previous to null or string
    return {
      count: data.count,
      next: data.next ?? null,
      previous: data.previous ?? null,
      results: data.results ?? [],
    };
  }

  async fetchLocation(locationName: string): Promise<Location> {
    const url = `${PokeAPI.baseURL}/location-area/${encodeURIComponent(locationName)}`;

    // Try cache first
    const cached = this.cache.get<Location>(url);
    if (cached) return cached;

    const res = await fetch(url);
    if (!res.ok) {
      throw new Error(`Failed to fetch location '${locationName}': ${res.status} ${res.statusText}`);
    }
    const data = (await res.json()) as Location;
    // Cache successful response
    this.cache.add(url, data);
    return data;
  }

  async fetchPokemon(pokemonName: string): Promise<Pokemon> {
    const url = `${PokeAPI.baseURL}/pokemon/${encodeURIComponent(pokemonName)}`;

    const cached = this.cache.get<Pokemon>(url);
    if (cached) return cached;

    const res = await fetch(url);
    if (!res.ok) {
      throw new Error(`Failed to fetch pokemon '${pokemonName}': ${res.status} ${res.statusText}`);
    }
    const data = (await res.json()) as Pokemon;
    this.cache.add(url, data);
    return data;
  }
}

export type ShallowLocations = {
  count: number;
  next: string | null;
  previous: string | null;
  results: Array<{
    name: string;
    url: string;
  }>;
};

// A partial type describing the location-area object from PokeAPI.
// Only fields we might reasonably use are included; extra fields are allowed.
export type Location = {
  id: number;
  name: string;
  location: {
    name: string;
    url: string;
  } | null;
  names?: Array<{
    language: { name: string; url: string };
    name: string;
  }>;
  pokemon_encounters?: Array<{
    pokemon: { name: string; url: string };
    version_details: unknown[];
  }>;
  // Allow unknown properties to exist without forcing full typing
  [key: string]: unknown;
};

export type Pokemon = {
  id: number;
  name: string;
  base_experience: number;
  height?: number;
  weight?: number;
  stats?: Array<{
    base_stat: number;
    effort?: number;
    stat?: {
      name: string;
      url?: string;
    };
  }>;
  types?: Array<{
    slot?: number;
    type?: {
      name: string;
      url?: string;
    };
  }>;
  [key: string]: unknown;
};
