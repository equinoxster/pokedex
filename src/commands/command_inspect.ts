import type { State } from "../state.js";

export async function commandInspect(state: State, ...args: string[]): Promise<void> {
  if (args.length === 0) {
    console.log("Please provide a Pokemon name. Usage: inspect <pokemon_name>");
    return;
  }

  const pokemonName = args.join("-").toLowerCase();
  const pokemon = state.pokedex[pokemonName];

  if (!pokemon) {
    console.log("you have not caught that pokemon");
    return;
  }

  console.log(`Name: ${pokemon.name}`);
  if (typeof pokemon.height === "number") {
    console.log(`Height: ${pokemon.height}`);
  }
  if (typeof pokemon.weight === "number") {
    console.log(`Weight: ${pokemon.weight}`);
  }

  console.log("Stats:");
  const stats = pokemon.stats ?? [];
  for (const stat of stats) {
    const statName = stat.stat?.name ?? "unknown";
    console.log(`  -${statName}: ${stat.base_stat}`);
  }

  console.log("Types:");
  const types = pokemon.types ?? [];
  for (const entry of types) {
    const typeName = entry.type?.name ?? "unknown";
    console.log(`  - ${typeName}`);
  }
}
