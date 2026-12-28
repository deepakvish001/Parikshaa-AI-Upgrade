## The idea

`floor: number` promises a floor for every door. The notebook cannot keep that promise. Write `floor?: number`, and the type says what is true: a number, or nothing. From then on TypeScript asks you at every use: and if it is not there?

## Step by step

**1. Read the error in the data.** In `book.ts`: `Property 'floor' is missing in type … but required in type 'Door'`. The data is right, the old postman did not know. So the type has to change.

**2. Put the two question marks.**

```ts
floor?: number;
landmark?: string;
```

**3. Now the errors move into `where`.** `Argument of type 'number | undefined' is not assignable to parameter of type 'number'`. In words: `floorWords` wants a number, and what you hand over may be `undefined`. This is the very line that printed `Floor undefined.`

**4. Ask first, then use.** Behind the test the value is a plain number, and the error is gone.

```ts
if (door.floor !== undefined) words.push(floorWords(door.floor));
```

**5. Collect and join.** Each fact that is there goes into a list. An empty list means `Ask at the gate.`, any other is joined with a space. That is shorter than four separate cases.

For the landmark, `if (door.landmark)` is right: `undefined` and the empty text both count as none, and both are false.

## Common mistakes

- **`if (door.floor)`.** It is false for `0` too, and the ground floor is lost. It builds, so only the page shows it.
- **`door.floor ?? 0`.** Now a door without a floor says `Ground floor.` The postman knocks at the wrong door.
- **`door.floor!`.** The `!` tells the compiler "I am sure". It repairs nothing: `Floor undefined.` is back.

## The whole solution

[[code-tabs]]
