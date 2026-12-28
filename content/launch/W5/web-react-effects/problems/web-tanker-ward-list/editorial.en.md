## The idea

The page runs in a circle. The effect calls the office, the answer goes into state, the state draws the component again, and the draw makes a new `question`. React compares it with the last one. `{ ward: "Ward 4", bigOnly: false }` is not the same object as another `{ ward: "Ward 4", bigOnly: false }`, even with the same words inside. So the list has changed, the effect runs, and the office rings again.

An effect should depend on what the question is made of, not on the box it comes in.

## Step by step

**1. Ask what a new question is.** Another ward, or another tick. Both are plain values, text and `true` or `false`, and React compares those by what they are.

**2. Put the object together inside the effect.**

```tsx
useEffect(() => {
  askOffice({ ward, bigOnly }).then(setTrips);
}, [ward, bigOnly]);
```

A new answer draws the page, both values are as before, and the effect rests. The circle is broken.

**3. Leave the street out.** The trips are here already. Which of them to show follows from `trips` and `street`, so it is worked out in the draw. No effect and no call are needed.

The office answers in the order of the questions. On a real network an old answer can come last, and that needs a guard of its own.

The same circle is there when the object is an array or a function made in the component, and when there is no list at all.

## Common mistakes

- **An empty list `[]`.** The panel stays at 1, which looks like success. But a new ward is never asked, and the old streets stand under its name.
- **Setting the trips only when they differ.** The circle stops after one turn too many: the panel says 2 where it should say 1, and each letter in the street field is a call again.
- **`useMemo` for the question with a value missing.** With only `[ward]` the tick changes, but the question does not.
- **The street in the list.** Six letters, six calls, and the same answer six times.

## The whole solution

[[code-tabs]]
