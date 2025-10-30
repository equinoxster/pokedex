export class PokeAPI {
  private static readonly baseURL = "https://pokeapi.co/api/v2";

  constructor() {}

  async fetchLocations(pageURL?: string): Promise<ShallowLocations> {
    const url = pageURL ?? `${PokeAPI.baseURL}/location-area?limit=20&offset=0`;
    const res = await fetch(url);
    if (!res.ok) {
      throw new Error(`Failed to fetch locations: ${res.status} ${res.statusText}`);
    }
    const data = (await res.json()) as ShallowLocations;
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
    const res = await fetch(url);
    if (!res.ok) {
      throw new Error(`Failed to fetch location '${locationName}': ${res.status} ${res.statusText}`);
    }
    const data = (await res.json()) as Location;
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
