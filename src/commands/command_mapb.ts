import type { State } from "../state.js";

export async function commandMapBack(state: State, ..._args: string[]): Promise<void> {
  const { pokeAPI, prevLocationsURL } = state;

  if (!prevLocationsURL) {
    console.log("you're on the first page");
    return;
  }

  const data = await pokeAPI.fetchLocations(prevLocationsURL);

  for (const loc of data.results) {
    console.log(loc.name);
  }

  state.nextLocationsURL = data.next;
  state.prevLocationsURL = data.previous;
}
