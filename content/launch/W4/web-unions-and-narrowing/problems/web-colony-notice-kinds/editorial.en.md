## The idea

`default` means "everything else". On the day it was written, everything else was only `dues`. Then a new kind arrived, and `default` took it in without asking anyone. Name every kind yourself, and leave `default` for the case that must not exist.

## Step by step

**1. Compare the two old functions.** Both have the same fault, but only `text` has a type error: it reads `amount`, which a postponed notice does not have. `urgency` reads no field, so nobody warned you there. It was luck that one of the two made a noise.

**2. Give each kind its own `case`.** After four cases TypeScript has crossed off all four shapes. The type of `notice` in the `default` branch is then `never`: a value that cannot exist.

**3. Make use of that.**

```ts
default:
  return unreachable(notice);
```

`unreachable` accepts only a `never`. Take out one `case` and try it: the compiler says `Argument of type 'Postponed' is not assignable to parameter of type 'never'`. It names the kind you forgot. This now happens in both files, every time the list of kinds grows.

**4. Look at the field that may be missing.** `newDay?: string` is a text or `undefined`. Ask before you print it.

## Common mistakes

- **A polite `default`**, such as "see the office". The page looks calm, and the reader never learns that the cleaning has moved.
- **One function repaired, the other forgotten.** `urgency` still sends a postponed notice to the bottom with the dues. No error tells you.
- **`moved to undefined`.** A template prints a missing value as a word.
- **`as` in the `default` branch.** Today's four kinds come out right. The fifth will be treated as a postponed one, in silence.

## The whole solution

[[code-tabs]]
