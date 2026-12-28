const wait = (ms) => new Promise((done) => setTimeout(done, ms));

// The store is on another computer: every call takes 10 ms.
export function openStore() {
  const slots = new Map();

  return {
    async read(time) {
      await wait(10);
      return structuredClone(slots.get(time) ?? []);
    },

    async write(time, holds) {
      await wait(10);
      slots.set(time, structuredClone(holds));
    },
  };
}
