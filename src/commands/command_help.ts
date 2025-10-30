import type { CLICommand } from "../command.js";

export function commandHelp(commands: Record<string, CLICommand>): void {
  console.log("Welcome to the Pokedex!");
  console.log("Usage:\n");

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
