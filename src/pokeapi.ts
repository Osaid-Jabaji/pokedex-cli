import { Cache } from "./pokecache.js";

// -------------------
// Types
// -------------------
export type ShallowLocations = {
  count: number;
  next: string | null;
  previous: string | null;
  results: { name: string; url: string }[];
};

export type Pokemon = {
  name: string;
  base_experience: number;
  height: number;
  weight: number;
  stats: {
    base_stat: number;
    stat: {
      name: string;
    };
  }[];
  types: {
    type: {
      name: string;
    };
  }[];
};


export type Location = {
  id: number;
  name: string;
  pokemon_encounters: {
    pokemon: {
      name: string;
      url: string;
    };
  }[];
};

// -------------------
// PokeAPI class
// -------------------
export class PokeAPI {
  private static readonly baseURL = "https://pokeapi.co/api/v2";

  private cache: Cache;

  constructor(cache?: Cache) {
    // use a cache or create a default 5-minute cache
    this.cache = cache || new Cache(5 * 60 * 1000);
  }

  async fetchPokemon(name: string): Promise<Pokemon> {
  const url = `${PokeAPI.baseURL}/pokemon/${name}`;

  const cached = this.cache.get<Pokemon>(url);
  if (cached) return cached;

  const res = await fetch(url);
  if (!res.ok) throw new Error(`Pokemon not found: ${name}`);

  const data = (await res.json()) as Pokemon;
  this.cache.add(url, data);
  return data;
}


  // Fetch a paginated list of location areas
  async fetchLocations(pageURL?: string): Promise<ShallowLocations> {
    const url = pageURL || `${PokeAPI.baseURL}/location-area/`;

    // Check cache first
    const cached = this.cache.get<ShallowLocations>(url);
    if (cached) {
      // Uncomment to debug cache usage
      // console.log(`[Cache] Using cached data for ${url}`);
      return cached;
    }

    // Fetch from API
    const res = await fetch(url);
    if (!res.ok) throw new Error(`Failed to fetch locations: ${res.statusText}`);
    const data = (await res.json()) as ShallowLocations;

    // Save to cache
    this.cache.add(url, data);

    return data;
  }

  // Fetch details of a single location area
  async fetchLocation(locationName: string): Promise<Location> {
    const url = `${PokeAPI.baseURL}/location-area/${locationName}`;

    // Check cache first
    const cached = this.cache.get<Location>(url);
    if (cached) {
      // console.log(`[Cache] Using cached location: ${locationName}`);
      return cached;
    }

    const res = await fetch(url);
    if (!res.ok) throw new Error(`Failed to fetch location: ${res.statusText}`);
    const data = (await res.json()) as Location;

    this.cache.add(url, data);

    return data;
  }
}
