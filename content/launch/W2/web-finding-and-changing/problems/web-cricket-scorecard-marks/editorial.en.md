## The idea

An element can have several classes at once. `row.classList` lets you put **one** of them on or off and leaves the others alone. For each mark you ask one question, "is it true now?", and the answer decides whether the class is there.

## Step by step

**1. Ask the two questions.** Give each answer a name:

```js
const isFifty = batter.runs >= 50;
const isDuck = batter.runs === 0 && batter.out;
```

Both are `true` or `false`. The words "and is out" in the rule become `&&`.

**2. Put the class on or off.** `classList` has three methods you will use often:

- `add("fifty")` puts the class on. If it is already there, nothing happens.
- `remove("fifty")` takes it off. If it is not there, nothing happens.
- `toggle("fifty", isFifty)` does the one or the other: with `true` it adds, with `false` it removes.

The third is just what we need:

```js
row.classList.toggle("fifty", isFifty);
row.classList.toggle("duck", isDuck);
```

It does not matter what the row looked like before. After these two lines it is right, the first time and the tenth time. `captain` and `keeper` are never touched.

## Common mistakes

- **`row.className = "row fifty"`.** This writes all the classes anew. Asha gets her gold row and is no longer captain.
- **Only `add`.** The first innings looks perfect. In the second Asha is out for 0 and her row is still marked as a fifty.
- **`toggle("fifty")` without the second value.** Then it turns the class around: on, off, on. Press `First innings` once more and the gold is gone, although 54 is still 54.
- **Only `runs === 0`.** Farah is on `0*`. She was never out, so it is not a duck.

## The whole solution

[[code-tabs]]
