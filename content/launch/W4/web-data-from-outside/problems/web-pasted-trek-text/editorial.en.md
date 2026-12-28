## The idea

Types describe the code you wrote. They know nothing about a text that somebody pasted a second ago. `JSON.parse` admits this in the worst way: it gives `any`, and `any` fits everywhere, so `trek: JSON.parse(text)` shows no error at all. The bug appears on the page instead, where `"7.5" + "7.5"` makes `7.57.5`.

## Step by step

**1. Make the compiler ask.** Name the value `unknown`. Everything may go into an `unknown`, but nothing may be done with it until you have looked.

```ts
const data: unknown = JSON.parse(text);
return { ok: true, trek: data }; // now an error
```

**2. Look, in the right order.** First `typeof value === "object"`. That is also true for `null`, so ask about `null` next. Then `"km" in value` tells TypeScript that the field is there, and `typeof value.km === "number"` tells it what the field holds. A list is an object too, but it has no `place`, so it falls out by itself.

**3. Give the answer a type.** A function whose return type is `value is Trek` answers yes or no, and after a yes the compiler treats the value as a `Trek`.

**4. Return a value or a reason.** `JSON.parse` stops with an error on a broken text. Catch it close to where it happens. `Reading` has two shapes, so whoever gets it must ask `ok` first and cannot forget the bad case.

**5. Fill one place, empty the other.** Both branches of `showReading` set both places. Then no old card and no old reason can stay.

## Common mistakes

- **Only asking whether the fields are there.** `"km" in value` is true for `"7.5"` as well.
- **`data as Trek`.** It builds, and `{}` becomes a card that says `undefined`. You told the compiler something that nobody checked.
- **Asking for more than 0 seats.** A full trek is still a trek.
- **Never clearing the reason.** The first bad text looks right. The good one after it shows both.

## The whole solution

[[code-tabs]]
