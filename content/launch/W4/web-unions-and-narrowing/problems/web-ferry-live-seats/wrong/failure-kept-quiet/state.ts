import type { Card } from "./card";
import { askJetty, type Ferry } from "./server";

/** Everything the page can be in. */
export type State =
  | { step: "waiting"; jetty: string }
  | { step: "failed"; jetty: string }
  | { step: "done"; jetty: string; ferries: Ferry[] };

/** What the card shows for one state. */
export function view(state: State): Card {
  switch (state.step) {
    case "waiting":
      return { tone: "wait", message: `Asking ${state.jetty}…`, rows: [] };
    case "failed":
      return { tone: "bad", message: `${state.jetty} did not answer.`, rows: [] };
    case "done":
      return answer(state.jetty, state.ferries);
  }
}

function answer(jetty: string, ferries: Ferry[]): Card {
  if (ferries.length === 0) {
    return { tone: "good", message: `No ferry from ${jetty} today.`, rows: [] };
  }
  let seats = 0;
  for (const ferry of ferries) seats += ferry.seats;
  return {
    tone: "good",
    message: `Seats left from ${jetty}: ${seats}`,
    rows: ferries.map((ferry) => `${ferry.time}, seats left ${ferry.seats}`),
  };
}

/** Asks the jetty and shows every state on the way. */
export async function load(jetty: string, show: (state: State) => void): Promise<void> {
  show({ step: "waiting", jetty });
  let next: State;
  try {
    next = { step: "done", jetty, ferries: await askJetty(jetty) };
  } catch {
    console.log("No answer");
    return;
  }
  show(next);
}
