import type { State } from "../state.js";

export async function commandExit(state: State): Promise<void> {
  console.log("Closing the Pokedex... Goodbye!");
  // Ensure the readline interface is closed before exiting
  state.rl.close();
  process.exit(0);
}
