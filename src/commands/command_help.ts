import type { State } from "../state.js";

export async function commandHelp(state: State, ..._args: string[]): Promise<void> {
  console.log("Welcome to the Pokedex!");
  console.log("Usage:\n");

  const { commands } = state;
  // Maintain insertion order from getCommands()
  for (const cmd of Object.values(commands)) {
    if (cmd.name === "help") {
      console.log(`${cmd.name}: ${cmd.description}`);
    }
  }
  for (const cmd of Object.values(commands)) {
    if (cmd.name !== "help") {
      console.log(`${cmd.name}: ${cmd.description}`);
    }
  }
}
