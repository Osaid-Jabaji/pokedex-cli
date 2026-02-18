import type { State } from "./state.js";

export async function commandMapBack(state: State): Promise<void> {
  if (!state.prevLocationsURL) {
    console.log("You're on the first page");
    return;
  }

  try {
    const data = await state.pokeapi.fetchLocations(state.prevLocationsURL);

    for (const loc of data.results) {
      console.log(loc.name);
    }

    state.nextLocationsURL = data.next || undefined;
    state.prevLocationsURL = data.previous || undefined;
  } catch (err) {
    console.error("Error fetching locations:", err);
  }
}
