import geysers from "./geysers.json" with { type: "json" };

export const names = geysers.map((geyser) => geyser.name);

const states = new Map(names.map((name) => [name, "never started"]));

// Starts a geyser. Gives a promise: its name when the water is hot, or an error.
export function heat(name, { signal } = {}) {
  const { ms, broken } = geysers.find((geyser) => geyser.name === name);

  return new Promise((resolve, reject) => {
    function stop() {
      clearTimeout(timer);
      states.set(name, "off");
      reject(signal.reason);
    }

    function finish() {
      signal?.removeEventListener("abort", stop);
      states.set(name, broken ? "broken" : "ready");
      if (broken) reject(new Error(`Geyser ${name} is broken`));
      else resolve(name);
    }

    states.set(name, "on");
    const timer = setTimeout(finish, ms);
    if (signal?.aborted) stop();
    else signal?.addEventListener("abort", stop, { once: true });
  });
}

// Runs once, when the program ends.
process.on("exit", () => {
  for (const [name, state] of states) console.log(`${name}: ${state}`);
});
