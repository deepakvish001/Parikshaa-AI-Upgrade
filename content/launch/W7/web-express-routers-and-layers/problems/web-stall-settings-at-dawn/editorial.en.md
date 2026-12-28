## The idea

The environment knows only text. If each file reads `process.env` when it needs something, each file must also remember that `"false"` is a text that counts as true, that `"0"` is not `0`, and that a name may be missing. Do it **once, at the start, in one function**. What comes out has the right types and cannot change, so the rest of the program never doubts it.

## Step by step

**1. Missing or not.** First bring the two kinds of missing together: `env[name] ?? ""`. If the text is empty, take the default. A setting without a default gets `undefined`, and that is our mark for "bad".

**2. Read the text strictly.** `Number` is too kind: `Number("1e1")` is 10 and `Number(" ")` is 0. `parseInt` is kinder still, `parseInt("12kg", 10)` is 12. So look at the letters first with `/^\d+$/`, then at the limits. For yes or no compare with `"true"` and with `"false"`; anything else, `"yes"` or `"FALSE"`, is bad. A guess here would promise a delivery that nobody makes.

**3. Collect, then throw.** Each bad setting puts its name in a list, and the function goes on. Only at the end does it throw, once:

```js
throw Object.assign(new Error(`Bad settings: ${names.join(", ")}`), { names });
```

The person at the stall then mends all of them in one go, not one per restart. The error holds the names and never the values: some settings are passwords, and errors end up in logs.

**4. Freeze.** `Object.freeze` makes sure that no route can change the discount for everybody by accident.

## Why the function takes `env`

`readSettings(process.env)` and `readSettings({ TABLES: "12" })` run the same code. A test needs no real environment, and two sets of settings can be compared in one process, which is just what `POST /try` does.

At work a server with bad settings usually prints them and ends with an error, so that the new version never goes live. Here it stays up to show them to you. Many teams write the rules as a `zod` schema; beware of `z.coerce.boolean()`, which takes `"false"` for true.

## Common mistakes

- **`Number(env.DISCOUNT_PERCENT) || 10`.** The stall that wants no discount gives 10 percent, since `0 || 10` is 10.
- **`Boolean(env.HOME_DELIVERY)`.** Any text that is not empty is true, `"false"` too.
- **Throwing at the first bad one.** It is right, and it costs the owner three restarts.

## The whole solution

[[code-tabs]]
