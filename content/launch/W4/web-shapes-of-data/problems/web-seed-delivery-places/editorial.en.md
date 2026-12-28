## The idea

TypeScript looks at the shape of an object, not at the name of its type. A farm was never told that it is a `Stop`. It has a `place` with a `village` and a `pin`, and that is all a `Stop` asks for, so it fits.

## Step by step

**1. Read the error.** `Argument of type 'Farm' is not assignable to parameter of type 'Stop'` stands in `main.ts`. The next line says what is wanted: `Type 'Farm' is missing the following properties from type 'Stop': village, pin`. The farm has them, but one step deeper, inside `place`.

**2. Describe the real shape.** Give the inner object its own type, and put it inside:

```ts
type Place = { village: string; pin: string };
type Stop = { place: Place };
```

The errors in `main.ts` go away for farms and shops together. Now `label` itself turns red, because `stop.village` is not there any more.

**3. Follow the shape.** `stop.place.village` is a text. The label is right for both kinds of stop.

**4. Count the villages.** A `Set` keeps each value once. For texts, equal words are one value, so the label itself is a good key: it holds the name and the PIN.

```ts
new Set(stops.map((stop) => label(stop))).size
```

## Common mistakes

- **A `Set` of `stop.place`.** Two objects with the same words are still two objects. Monday would count 5.
- **Only the village name.** There are two places called Rampur on Thursday. The PIN tells them apart.
- **`Farm | Shop` as the parameter.** The page works, but the label now knows about farms and shops. A school garden with a `place` could not get a label. Ask only for what you read.
- **Asking for `landmark` too.** Shops have one and farms do not, so farms no longer fit.

## The whole solution

[[code-tabs]]
