import { createInterface } from "node:readline";
import { getCommands } from "./command.js";

export function cleanInput(input: string): string[] {
  const parts = input.trim().split(" ");
  return parts.filter((word) => word.trim() !== "");
}

export function startREPL(): void {
  const rl = createInterface({
    input: process.stdin,
    output: process.stdout,
  });

  rl.setPrompt("pokedex> ");
  rl.prompt();

  rl.on("line", (line: string) => {
    const words = cleanInput(line);
    if (words.length === 0) {
      rl.prompt();
      return;
    }
    const commandName = words[0].toLowerCase();
    const commands = getCommands();
    const cmd = commands[commandName];

    if (!cmd) {
      console.log("Unknown command");
      rl.prompt();
      return;
    }

    try {
      cmd.callback(commands);
    } catch (err) {
      const message = err instanceof Error ? err.message : String(err);
      console.error(`Error: ${message}`);
    }
    rl.prompt();
  });
}