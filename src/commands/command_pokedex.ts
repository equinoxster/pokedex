import type { State } from "../state.js";

export async function commandPokedex(state: State, ..._args: string[]): Promise<void> {
  console.log("Your Pokedex:");

  const pokemonNames = Object.keys(state.pokedex);
  for (const name of pokemonNames) {
    console.log(` - ${name}`);
  }
}
