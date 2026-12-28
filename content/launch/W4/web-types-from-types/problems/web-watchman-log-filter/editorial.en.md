## The idea

`Entry` is a union: one of four shapes, told apart by `kind`. From a union we can take members out by asking a question about each one. So the filter needs no list of its own shapes. It asks `Entry`.

## Step by step

**1. The kinds that can be picked.**

```ts
export type FilterKind = Exclude<Entry["kind"], "note">;
```

`Entry["kind"]` is all four names. `Exclude` drops the ones that fit `"note"`. Rename a kind in `data.ts`, and the old name in `kinds` becomes an error at once.

**2. The kind decides the shape.** `Extract` is the other way round: it keeps the members that fit.

```ts
export function ofKind<K extends FilterKind>(entries: readonly Entry[], kind: K): Extract<Entry, { kind: K }>[]
```

At a call with `"vehicle"`, `K` is just that text. The one member of `Entry` with this `kind` is `Vehicle`, so a list of vehicles comes back.

**3. Say what the yes means.** `entry.kind === kind` compares with a value that TypeScript does not know yet, so it cannot narrow by itself. `entry is …` tells it. Take care: it believes you, right or wrong.

**4. A gate that is surely there.** `Vehicle["gate"]` is a number, `null` or `undefined`. `NonNullable` takes the last two away.

```ts
export type GatedVehicle = Vehicle & { gate: NonNullable<Vehicle["gate"]> };
```

The test must match this type: not `undefined`, and not `null`.

## Common mistakes

- **Testing the gate as true or false.** `0` is false, and the small gate by the temple is gone.
- **Testing only for `undefined`.** It builds, since `is` is believed, and the page prints `gate null`.
- **Notes among the kinds.** `Entry["kind"]` alone still has `note`.
- **`any[]` back from the filter.** Then a visitor may be asked for a plate.

## The whole solution

[[code-tabs]]
