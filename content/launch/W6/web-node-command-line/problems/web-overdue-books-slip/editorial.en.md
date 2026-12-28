## The idea

The words after a program's name are a small language, and every program on the terminal speaks it in the same way: long names, short letters, values, `--help`. So do not take `process.argv` apart by hand. Describe the options, let `parseArgs` read them, and keep your own code for what only you can know: that a value makes sense.

## Step by step

**1. Describe.** One entry for each option:

```js
days: { type: "string", short: "d", default: "1" },
```

There is no type for numbers. What a user types is text, so the default is text too. For free you also get `--days=7`, `-d7`, and `-cd 7` for two letters at once.

**2. Catch.** By default `parseArgs` is strict: for an unknown option, a missing value or an extra word it throws. That is a mistake of the user, not of the program, so they should see one line and not a stack. `fail` writes it with `console.error` and ends with 2, the code that many tools use for "called wrongly". A script can then tell this from a list that is only empty.

**3. Help first.** Who asks for help gets it as the **answer**: on standard output, with exit code 0. Then `node overdue.js --help | less` works.

**4. Look at the value.** `Number("seven")` is `NaN`, and `Number("")` is 0. Test the text before you turn it:

```js
if (!/^\d+$/.test(values.days)) fail(`--days needs a whole number, not "${values.days}"`);
```

**5. Choose, then print.** One `filter` holds both conditions. An option that was not given is `undefined`, and then every village is right.

## Common mistakes

- **`Number(values.days) || 1`.** 0 counts as false, so `--days 0` becomes 1 and the books due today are missing.
- **No look at `--days`.** Nothing is `>= NaN`. The list is empty, and the librarian believes that nobody is late.
- **Letting the error through.** Exit code 1 and ten lines about Node's inside, for one wrong letter.

At work, tools with many commands often use a package such as `commander`. For a handful of options `parseArgs` is enough.

## The whole solution

[[code-tabs]]
