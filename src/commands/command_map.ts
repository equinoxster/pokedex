import type { State } from "../state.js";

export async function commandMap(state: State, ..._args: string[]): Promise<void> {
  const { pokeAPI } = state;
  const pageURL = state.nextLocationsURL ?? undefined;

  const data = await pokeAPI.fetchLocations(pageURL);

  for (const loc of data.results) {
    console.log(loc.name);
  }

  state.nextLocationsURL = data.next;
  state.prevLocationsURL = data.previous;
}
