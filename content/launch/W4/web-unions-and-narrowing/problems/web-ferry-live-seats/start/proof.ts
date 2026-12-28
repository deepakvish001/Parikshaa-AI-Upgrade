import type { State } from "./state";

// Three states that make no sense. Your type must refuse each of them.
// If it allows one, the compiler says "Unused '@ts-expect-error' directive" at that line.

// @ts-expect-error While we wait there are no ferries yet.
export const waitingWithFerries: State = { step: "waiting", jetty: "Kanak Ghat", ferries: [] };

// @ts-expect-error A jetty that did not answer gave no ferries.
export const failedWithFerries: State = { step: "failed", jetty: "Kanak Ghat", ferries: [] };

// @ts-expect-error A jetty that answered always gave a list, even an empty one.
export const doneWithoutFerries: State = { step: "done", jetty: "Kanak Ghat" };
