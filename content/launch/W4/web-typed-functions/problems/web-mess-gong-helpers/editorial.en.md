## The idea

`undefined` and `void` look alike, but they say different things.

- `=> undefined` is a demand on the helper: give back `undefined` and nothing else.
- `=> void` is a promise by the gong: whatever you give back, nobody will look at it.

```ts
export type Helper = (meal: string) => void;
```

`note` gives the number that `lines.push` gives, and `openStore` gives true or false. With `undefined` both are refused, though they do no harm. With `void` both fit, and so does a function that gives nothing.

The other half of the promise holds for the gong. The result of `helper("Lunch")` has the type `void`, and TypeScript refuses to test it in an `if`. A helper that returns `false` cannot stop the others by accident.

One thing to know: this freedom is for a function that is **handed over** to such a type. If you write `: void` on a function of your own, a `return 5` inside it is an error.

## Step by step

**1. Give each gong its own list.** It lives inside `makeGong`, so the guest wing's gong starts empty.

**2. `add` gives back a function.**

```ts
helpers.add(helper);
return () => helpers.delete(helper);
```

`delete` gives true or false, but `Leave` is `() => void`, so that is fine: `void` helps us here as well. Deleting a second time finds nothing and does nothing.

**3. Ring from a copy.**

```ts
const listening = [...helpers];
for (const helper of listening) helper(meal);
return listening.length;
```

Farhan may leave and Gurpreet may join while the loop runs. `listening` does not change.

## Common mistakes

- **Going through the live list.** Farhan is taken out, all move up one place, and John is passed over.
- **`every` in place of a loop.** It builds, but `every` stops at the first `false`: at Dinner Kiran and Lata hear nothing.
- **`splice(indexOf(helper), 1)` with no test.** On the second call `indexOf` gives -1, and `splice` takes out the last helper.
- **`=> any`.** It takes every helper too, but anyone may then use the result, and nothing warns them.

## The whole solution

[[code-tabs]]
