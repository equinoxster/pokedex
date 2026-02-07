import type { State } from "../state.js";

const MIN_CATCH_CHANCE = 0.1;
const BASE_EXPERIENCE_SCALE = 300;

function calculateCatchChance(baseExperience: number): number {
  const rawChance = 1 - baseExperience / BASE_EXPERIENCE_SCALE;
  return Math.max(MIN_CATCH_CHANCE, Math.min(1, rawChance));
}

export async function commandCatch(state: State, ...args: string[]): Promise<void> {
  if (args.length === 0) {
    console.log("Please provide a Pokemon name. Usage: catch <pokemon_name>");
    return;
  }

  const pokemonName = args.join("-").toLowerCase();
  console.log(`Throwing a Pokeball at ${pokemonName}...`);

  const pokemon = await state.pokeAPI.fetchPokemon(pokemonName);
  const chance = calculateCatchChance(pokemon.base_experience);
  const roll = Math.random();

  if (roll < chance) {
    state.pokedex[pokemon.name] = pokemon;
    console.log(`${pokemon.name} was caught!`);
  } else {
    console.log(`${pokemon.name} escaped!`);
  }
}
