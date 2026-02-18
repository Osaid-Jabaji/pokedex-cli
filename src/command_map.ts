import type { State } from "./state.js";

export async function commandMap(state: State): Promise<void> {
  const data = await state.pokeapi.fetchLocations(state.nextLocationsURL);

  for (const loc of data.results) {
    console.log(loc.name);
  }

  state.nextLocationsURL = data.next ?? undefined;
  state.prevLocationsURL = data.previous ?? undefined;
}
