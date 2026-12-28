// "Something" goes in and "something" comes out: main.ts can no longer tell a person from a floor.
export function after(list: readonly unknown[], now: unknown): unknown {
  return list[0];
}
