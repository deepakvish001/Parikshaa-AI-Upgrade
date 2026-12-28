import type { Card } from "./card";
import { askJetty, type Ferry } from "./server";

/** Everything the page can be in. */
export type State = { jetty: string; ferries: Ferry[] };

/** What the card shows for one state. */
export function view(state: State): Card {
  if (state.ferries.length === 0) {
    return { tone: "wait", message: `Asking ${state.jetty}…`, rows: [] };
  }
  let seats = 0;
  for (const ferry of state.ferries) seats += ferry.seats;
  return {
    tone: "good",
    message: `Seats left from ${state.jetty}: ${seats}`,
    rows: state.ferries.map((ferry) => `${ferry.time}, seats left ${ferry.seats}`),
  };
}

/** Asks the jetty and shows every state on the way. */
export async function load(jetty: string, show: (state: State) => void): Promise<void> {
  show({ jetty, ferries: [] });
  try {
    show({ jetty, ferries: await askJetty(jetty) });
  } catch {
    // There is no way to say "failed" yet.
    show({ jetty, ferries: [], step: "failed" });
  }
}
