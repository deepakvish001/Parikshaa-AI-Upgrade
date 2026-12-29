**Write `createStore` in `store.ts`**: a small typed store that holds one tiffin order, shared by the form, the kitchen screen and the bill. The other files are fixed.

`createStore(start)` gives an object with three functions:

- `read()` gives the current state, at first the start value.
- `change(patch)` sets the fields in `patch` and keeps the others. If no field gets a different value, nobody is told. The `start` object never changes.
- `listen(listener)`: `listener` is called with the new state after each change from now on. It gives back a function that stops it.

A listener may **stop itself while the others are being told**: no other one may be skipped. A listener may also **call `change` itself**: the last state each listener is told must be the final one.

**The types must agree.** The type of the state comes from `start`. `patch` has type `Partial<…>`: the same fields, each of which may be left out. `rules.ts` holds calls that must be refused, each under `@ts-expect-error`; if your types let one through, that comment is itself an error, and Submit fails. Do not use `any` or `as` in `store.ts`.

**Example.** At the start `Usual tray` changes nothing: `Told 0 times`. With `6` rotis the bill says `₹120` and `Told 1 times`. With `4` tiffins as well, a listener makes the delivery free: `₹360`.
