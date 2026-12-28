## The idea

Both faults have one root: `settings.js` works on whatever comes in. The merge walks along **any key** the message names, and the pattern may try **as long as it likes**. The cure is the same twice: say exactly what is allowed.

## Step by step

**1. How did every patient become staff?** `settings[key]` does not only find what we put there. Every object also has a `__proto__`, and through it the one object that all objects inherit from. The old merge walked in and wrote `staff: true` there. From then on `person.staff` was true for everybody. The way over `constructor` and `prototype` ends at the same place. This hole is called **prototype pollution**.

**2. Ask what is the object's own.**

```js
if (!Object.hasOwn(settings, key)) return null;
```

One line refuses the unknown `colour` and all the inherited names. `key in settings` is not enough: it says yes to `constructor` and `toString` too.

**3. Work on a copy.** `{ ...settings }` copies one level. The function calls itself for each group, so every changed group gets its own copy, and after a `null` the old settings are untouched.

**4. Ask for the kind, not for "something".** `if (value)` would lose `false`, `0`, `""` and `null`. And `typeof null` is `"object"`, so `null` needs its own word.

**5. A pattern that reads each digit in one way.** In `(\+?\d+[ -]?)+` a loop stands inside a loop. `900` can be one group, or `90` and `0`, or three groups. If the text ends wrongly, all ways are tried, and each further digit doubles their number. Node does one thing at a time, so everybody waits. This is called **ReDoS**.

```js
/^\+?\d(?:[ -]?\d){9,12}$/
```

Here each turn of the loop must take one digit, and at most 12 turns are made.

## Common mistakes

- **A list of bad keys only.** Whoever blocks `__proto__` forgets `constructor`.
- **`{ ...settings, ...changes }`.** It replaces the whole of `reminders`, and `quiet` is gone.
- **Only a limit of 1000 characters.** 40 were enough. A limit is good as a second wall, close to the longest honest text.

At work a schema (`zod` with `strictObject`) does step 2 and step 4 for you. For free keys, such as names, take a `Map`.

## The whole solution

[[code-tabs]]
