## The idea

What decides `this`? Not the place where a method is written, but **the way it is called**.

```ts
north.enter();            // this is north
const enter = north.enter;
enter();                  // this is undefined
```

`north.enter` without brackets is only the function. The gate stays behind. `onPress` then calls it like the last line, and `this.inside` has nothing to read from.

A function can say in its type which `this` it needs. `this` is written like a first parameter, but it is no real one: nobody passes it, and it is gone when the code runs.

```ts
enter(this: Gate): void          // call me with a gate before the dot
handler: (this: void) => void    // I will call you with nothing
```

These two do not fit, and that was the error in `main.ts`.

## Step by step

There are three good ways to keep the counts.

**1. Need no `this` at all.** Keep the counts in `let` variables inside `makeGate`. The functions remember them, and every call of `makeGate` makes new ones, so each gate has its own.

```ts
let inside = 0;
```

**2. Arrow functions in a class.** An arrow has no `this` of its own; it uses the one around it. `enter = () => { … }` as a class field stays tied to its gate.

**3. `bind`.** `this.enter = this.enter.bind(this)` makes a function whose `this` is fixed.

We chose the first: it is the shortest. Then the rules: compare with `inside < places` before you add, and with `inside > 0` before you take away. With 0 places the first test is never true, so every person is turned away.

## Common mistakes

- **Taking out only `this: Gate`.** The errors go, the bug stays. TypeScript checks `this` when a function is handed over only if its type names it.
- **Counts outside `makeGate`.** Then all the gates share one count.
- **No test in `leave`.** One extra press gives `-1 of 3 inside`.
- **Returning `any`.** Then the gate would accept `enter(2)` too, and `rules.ts` tells you so.

## The whole solution

[[code-tabs]]
