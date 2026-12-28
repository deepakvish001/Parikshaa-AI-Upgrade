## The idea

One big shape with every field optional can never say "a race needs a time". It lets in a race without `timeMs`, and a jump with goals. A result is really **one of three shapes**, and `kind` decides which. So: look at `kind`, choose the shape, hold the body to that shape alone.

## Step by step

**1. Three strict shapes.** Each has all its fields needed, and `kind` is one fixed word:

```js
z.strictObject({ kind: z.literal("race"), athlete: Name, timeMs: … })
```

`strictObject` makes a field of another sport a fault. Plain `z.object` would drop it without a word.

**2. The right kind of union.** `z.discriminatedUnion("kind", [...])` is told which field decides. For a race it gives only the faults of a race. For an unknown word, a missing `kind` or an empty body it gives one fault, with the path `["kind"]`.

`z.union` does not know what decides. It tries all three. If none fits, it often gives a single fault with an empty path, and the real ones are hidden inside it.

**3. Fouls.** `Centimetres.nullable()` allows `null` in the list, and nothing else that is no number. The path of a wrong attempt is `["attempts", 1]`; its first part is the field. Two wrong attempts are two issues but one field, so a `Map` keeps each field once.

**4. The summary, kind by kind.** After the check a `switch` on `kind` is safe: in the case `"jump"` there are attempts for sure.

- **Jump:** take the fouls out, then the longest. If nothing is left, there is no best: `null`.
- **Match:** ask about the draw first, then who has more.

## Common mistakes

- **`Math.max` with the fouls in it.** `Math.max(null, null)` is `0`. A jump of 0 cm is a lie; "no valid jump" is the truth.
- **Two answers for three cases.** `homeGoals > awayGoals ? home : away` gives every draw to the away side.
- **`if (!homeGoals)`** to find a missing field. 0 goals is a real number of goals.
- **Shapes by hand in a plain object.** `shapes[kind]` with the kind `"constructor"` finds something that is no shape. Use a `Map` or `Object.hasOwn`.

In TypeScript the same idea is a union told apart by one field, and `z.infer` makes that type from this very schema.

## The whole solution

[[code-tabs]]
