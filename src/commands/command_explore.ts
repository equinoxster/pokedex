import type { State } from "../state.js";

export async function commandExplore(state: State, ...args: string[]): Promise<void> {
  if (args.length === 0) {
    console.log("Please provide a location area name. Usage: explore <area_name>");
    return;
  }

  const locationName = args.join("-").toLowerCase();
  console.log(`Exploring ${locationName}...`);

  const location = await state.pokeAPI.fetchLocation(locationName);
  const encounters = location.pokemon_encounters ?? [];

  console.log("Found Pokemon:");
  for (const encounter of encounters) {
    console.log(` - ${encounter.pokemon.name}`);
  }
}
