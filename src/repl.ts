import type { State } from "./state.js";

export function cleanInput(input: string): string[] {
  const parts = input.trim().split(" ");
  return parts.filter((word) => word.trim() !== "");
}

export function startREPL(state: State): void {
  const { rl, commands } = state;

  rl.setPrompt("pokedex> ");
  rl.prompt();

  rl.on("line", async (line: string) => {
    const words = cleanInput(line);
    if (words.length === 0) {
      rl.prompt();
      return;
    }
    const commandName = words[0].toLowerCase();
    const cmd = commands[commandName];

    if (!cmd) {
      console.log("Unknown command");
      rl.prompt();
      return;
    }

    try {
      const args = words.slice(1);
      await cmd.callback(state, ...args);
    } catch (err) {
      const message = err instanceof Error ? err.message : String(err);
      console.error(`Error: ${message}`);
    }
    rl.prompt();
  });
}