## The idea

Three copies of the same fields will drift apart one day: here one says `holder`, another says `gate: string`. Write the shared part once and build the other types from it. Then a change in `Pass` reaches all of them.

## Step by step

**1. Read the first error.** `Property 'duty' does not exist on type 'BothPass'` stands in `back`. With `|` the pass is a staff pass **or** a press pass, and a press pass has no `duty`. The desk needs both at once, so the sign is `&`.

**2. Write the shared part once.** `Pass` gets `name` and `gate`. The others take them over and add their own field:

```ts
interface StaffPass extends Pass {
  duty: string;
}
```

If you leave `gate: string` in `StaffPass`, the compiler says `Interface 'StaffPass' incorrectly extends interface 'Pass'`. The copy that had drifted is found at once.

**3. Follow the red lines.** `pass.holder` in `front` becomes `pass.name`. In `join`, the error now says that `paper` is missing: a copy of the staff pass alone is not a pass for both.

**4. Join the two objects.** Spread both into a new one. Where both have a field, the later one wins, so the staff pass comes last:

```ts
return { ...press, ...staff };
```

## Common mistakes

- **`{ ...staff, ...press }`.** The types are happy, as a gate is a gate. But on Sunday the press gate wins.
- **One big type with `duty?` and `paper?`.** Then a staff pass without a duty is allowed, and nobody is told.
- **`as BothPass`.** The error is gone and the page prints `paper: undefined`.

**`type` or `interface`?** For objects either will do. A choice of words like `Gate` can only be a `type`.

## The whole solution

[[code-tabs]]
