## The idea

There are two functions here. The outer one is told the gate, once. The inner one is told the buses, again and again. The types say the same:

```ts
export type Announce = (...routes: string[]) => string;
export function announcer(gate: string): Announce
```

The three dots mean "all the arguments that come, as one list". The caller writes separate names; inside, `routes` is an ordinary `string[]`, and with no names it is an empty list, never `undefined`.

In `main.ts` the same dots work the other way: `announcers[index](...ready)` opens a list into separate arguments. That was the error in the starter: a list of unknown length does not fit a function that takes exactly one name.

## Step by step

**1. Keep the number in the outer function.**

```ts
let calls = 0;
return (...routes) => {
```

The inner function still sees `calls` and `gate` after `announcer` has finished. Each call of `announcer` makes a new `calls`, so each announcer has its own. The inner function needs no types of its own: TypeScript knows from `Announce` that `routes` is a `string[]`.

**2. Deal with no names first,** and leave before the number goes up.

**3. Join the names.** The last one stands apart; the rest get commas.

```ts
const last = routes[routes.length - 1];
const before = routes.slice(0, -1).join(", ");
```

With one name `before` is empty, and then `last` alone is the answer.

## Common mistakes

- **`calls` at the top of the file.** All gates share one number, and a new shift goes on from the old one.
- **Adding 1 before the empty case.** A quiet moment eats a number: after call 1 comes call 3.
- **Always writing `and`.** One bus becomes ` and Gokak`.
- **`...routes: any[]`.** The page works, but `announce(["Pune", "Satara"])` is let through as well: one argument that is a whole list.

## The whole solution

[[code-tabs]]
