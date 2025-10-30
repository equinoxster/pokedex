import { createInterface } from "node:readline";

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

    console.log(`Your command was: ${words[0].toLowerCase()}`);
    rl.prompt();
  });
}