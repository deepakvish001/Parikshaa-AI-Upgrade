const wait = (ms) => new Promise((done) => setTimeout(done, ms));

// The store is on another computer: every call takes 20 ms.
export function openStore() {
  const slots = new Map();

  return {
    async read(time) {
      await wait(20);
      return structuredClone(slots.get(time) ?? []);
    },

    async write(time, holds) {
      await wait(20);
      slots.set(time, structuredClone(holds));
    },
  };
}
