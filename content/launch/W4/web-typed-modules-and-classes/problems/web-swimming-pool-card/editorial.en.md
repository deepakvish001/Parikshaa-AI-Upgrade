## The idea

A class is worth its place when it looks after something that changes. The card keeps two facts, visits bought and visits used, and lets nobody else touch them. All the rest is worked out from these two, so it can never disagree with them.

## Step by step

**1. Read the errors.** They stand in `promise.ts`: `Type '"ok"' is not assignable to type '"left can be changed from outside"'`. The second text tells you what is wrong. In the starter every field is public, so `card.left = 99` would pass anywhere.

**2. Two private facts.** The words in the constructor make the fields and fill them:

```ts
constructor(
  readonly holder: string,
  private bought: number,
  private spent: number,
) {}
```

**3. Getters for the rest.** A `get` without a `set` can be read and never set. It is worked out at the moment you read it.

```ts
get left(): number {
  return this.bought - this.spent;
}
```

**4. Refuse first.** `use()` and `topUp()` test before they change anything, and say with `true` or `false` what happened. The page switches its buttons off, but a group of three can still ask three times when two visits are left.

**5. `static fromText`.** It belongs to the class, not to one card, because there is no card yet. A constructor always gives an object; a `static` function may also give `null`.

## Common mistakes

- **`left` as a field.** Set once in the constructor, it is wrong after the first visit.
- **`Number("")`.** That is `0`, so a missing number looks like a real one. Test the text for digits.
- **Only `visits > 0`.** Then `2.5` visits are sold.
- **Thinking that `private` hides at run time.** Only the compiler holds it. `#spent` is closed on the running page too.

## The whole solution

[[code-tabs]]
