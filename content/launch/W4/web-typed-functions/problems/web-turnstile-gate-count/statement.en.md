**Rewrite `gate.ts` so that all three methods still work when they are handed over as callbacks.** They count people at a stadium turnstile. Press a button now: nothing is counted, and an error appears in the console. The other files are fixed.

`main.ts` takes the methods off the gate: `onPress(button, north.enter)`. Later `onPress` calls that function on its own, with no gate before a dot. Its type says so: `(this: void) => void`.

`makeGate(places)` gives a gate for one stand:

- `enter()`: one person goes in. If the stand is full, nobody goes in and one more is turned away.
- `leave()`: one person comes out. With nobody inside, nothing changes.
- `status()`: a text such as `2 of 3 inside, 0 turned away`.

Every gate has its own counts. A stand with `0` places is always full.

`rules.ts` holds lines that the types must refuse, each under `@ts-expect-error`. If your types let one through, that line is itself an error, and Submit does not pass. Do not use `any` or `as` in `gate.ts`.

**Example.** The North stand has 3 places. Press **North in** four times: `3 of 3 inside, 1 turned away`. The South stand still says `0 of 2 inside, 0 turned away`.
