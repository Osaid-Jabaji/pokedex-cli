import type { State } from "./state.js";

export async function commandCatch(
  state: State,
  pokemonName?: string
): Promise<void> {
  if (!pokemonName) {
    console.log("Please provide a Pokemon name.");
    return;
  }

  console.log(`Throwing a Pokeball at ${pokemonName}...`);

  const pokemon = await state.pokeapi.fetchPokemon(pokemonName);

  // Chance decreases as base_experience increases
  const chance = Math.max(0.1, 1 - pokemon.base_experience / 400);

  if (Math.random() < chance) {
    console.log(`${pokemon.name} was caught!`);
    state.pokedex[pokemon.name] = pokemon;
  } else {
    console.log(`${pokemon.name} escaped!`);
  }
}
