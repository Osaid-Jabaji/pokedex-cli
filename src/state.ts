import { createInterface, type Interface } from "readline";
import { getCommands } from "./commands.js";
import { PokeAPI, type Pokemon } from "./pokeapi.js";

/* ✅ EXPORT THIS */
export type CLICommand = {
  name: string;
  description: string;
  callback: (state: State, ...args: string[]) => Promise<void>;
};

export type State = {
  rl: Interface;
  commands: Record<string, CLICommand>;
  pokeapi: PokeAPI;

  // ✅ REQUIRED for map / mapb
  nextLocationsURL?: string;
  prevLocationsURL?: string;

  // ✅ REQUIRED for catch
  pokedex: Record<string, Pokemon>;
};

export function initState(): State {
  const rl = createInterface({
    input: process.stdin,
    output: process.stdout,
    prompt: "Pokedex > ",
  });

  return {
    rl,
    commands: getCommands(),
    pokeapi: new PokeAPI(),
    nextLocationsURL: undefined,
    prevLocationsURL: undefined,
    pokedex: {},
  };
}
