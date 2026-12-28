export type Announce = (...routes: string[]) => string;

/** Gives the announcer of one gate. It numbers its own calls, and a call with no names takes no number. */
export function announcer(gate: string): Announce {
  let calls = 0;

  return (...routes) => {
    calls += 1;
    if (routes.length === 0) return `${gate}: no bus now`;

    const last = routes[routes.length - 1];
    const before = routes.slice(0, -1).join(", ");
    const names = before === "" ? last : `${before} and ${last}`;
    return `${gate}, call ${calls}: ${names}`;
  };
}
