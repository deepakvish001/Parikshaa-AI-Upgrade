## The idea

`removeEventListener` takes off one function: the very one that was added. Two arrow functions with the same text are still two functions. So keep the listener in a variable, and give that name to both calls. A second gift comes with it: when the same function is added twice to the same element for the same event, the browser keeps it once.

## Step by step

**1. The type of the event.** Inside `addEventListener("keydown", …)` TypeScript knows the event by itself. A function that stands alone has no such help, so you write it down:

```ts
const onKey = (event: KeyboardEvent): void => {
  const team = teamOf(event.key.toLowerCase());
  if (team === undefined) return;
```

A plain `Event` has no `key`: that is the starter's first error. The next ones say that `teamOf` may find nobody. Most keys on a keyboard belong to no team, so the function leaves there, and the buzzers stay open.

**2. The first press closes.** `onKey` takes itself off, and only then gives the point. A second press finds nobody listening.

**3. Start and Stop.** Start adds `onKey`, Stop removes it. To remove what is not there is allowed and does nothing, so Stop needs no question after a win.

A `let open = false` that the listener reads is a right answer as well. Then one listener is there all the time and has to ask at each key.

## Common mistakes

- **A new arrow in `removeEventListener`.** It builds, it runs, and it removes nothing. After Stop the keys still count.
- **The function made inside Start.** Each Start makes another one. Two clicks, and one press gives two points.
- **`event.key` compared as it comes.** With Caps Lock on it is `A`.
- **`event as KeyboardEvent`.** Now the function could be given to `click` as well, and `key` would be `undefined` there.

## The whole solution

[[code-tabs]]
