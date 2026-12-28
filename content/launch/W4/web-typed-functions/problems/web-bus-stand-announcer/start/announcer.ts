// This type takes one name. main.ts has none, one or many.
export type Announce = (route: string) => string;

export function announcer(gate: string): Announce {
  return () => `${gate}: ...`;
}
