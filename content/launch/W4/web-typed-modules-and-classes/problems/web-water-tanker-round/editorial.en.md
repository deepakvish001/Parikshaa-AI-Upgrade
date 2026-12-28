## The idea

Types belong in a file of their own, and they exist only while the compiler reads. A union of words describes the office's data as it is. An `enum` is different: it makes new values that stay in the page. And a text that needs only one stop needs no object to remember things.

## Step by step

**1. Read the first error.** In `round.ts`: `Type 'string' is not assignable to type 'Status'`. The office wrote a word, the type wants an `enum` member, which is a number here. So no `case` ever matched, and the page said `undefined`.

**2. Name the words.**

```ts
export type Status = "waiting" | "coming" | "filled";
```

`round.ts` is clean now. `status.ts` turns red instead: `Status` is only a type, so `Status.Waiting` is gone.

**3. One word for each status.** With `Record<Status, string>` the compiler asks for a text for all three, and for no other.

**4. A plain function.** The class kept `minutes` between two calls. A stop without a time then showed its neighbour's. What goes in decides what comes out, so a function is enough:

```ts
return stop.minutes === undefined ? word : `${word}, ${time(stop.minutes)}`;
```

A class earns its place when something must be remembered between calls.

**5. Hand the types on.** `main.ts` said that `./desk` has no exported member `Stop`. Plain `export { Stop }` gives another error: each file is turned into JavaScript alone, and nobody there knows that `Stop` is a type. `export type` says it.

## Common mistakes

- **`type Status = string`.** The errors go, and a wrong word in the data goes unseen too.
- **`if (stop.minutes)`.** It is false for `0`, and the tanker at the gate shows no time.
- **`minutes > 60` for the hours.** Exactly 60 is already `1 h`.

## The whole solution

[[code-tabs]]
