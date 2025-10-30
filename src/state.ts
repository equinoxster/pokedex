import { createInterface, type Interface } from "node:readline";
import { getCommands } from "./command.js";

export type State = {
  rl: Interface;
  commands: Record<string, CLICommand>;
};

export type CLICommand = {
  name: string;
  description: string;
  // More flexible signature: include full state and parsed args
  callback: (state: State, args: string[]) => void;
};

export function initState(): State {
  const rl = createInterface({
    input: process.stdin,
    output: process.stdout,
  });

  const commands = getCommands();

  return { rl, commands };
}
