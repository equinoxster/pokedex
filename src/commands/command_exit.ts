import type { State } from "../state.js";

export function commandExit(state: State, _args: string[]): void {
  console.log("Closing the Pokedex... Goodbye!");
  // Ensure the readline interface is closed before exiting
  state.rl.close();
  process.exit(0);
}
