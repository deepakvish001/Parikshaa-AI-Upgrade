## The idea

Memory ends with the program. What the next run must know has to lie in a file, and JSON turns an object into text and back again.

The hard part is one question: why could the register not be read? "It is not there yet" and "it is there but broken" both arrive in the same `catch`, and they need opposite answers. In the first case begin with an empty register. In the second, touch nothing: the file still holds numbers that a person can save.

## Step by step

**1. Read, and name the one error you expect.**

```js
} catch (error) {
  if (error.code !== "ENOENT") {
```

`ENOENT` means that there is no such file. An error from `JSON.parse` has no such code, so it lands with the broken ones, and so does a file that may not be read.

**2. Add.** `taken[block] ?? 0` gives a new block its start.

**3. Write, then log.** The totals are written whole, so `writeFile`. The log only grows, so `appendFile`: it need not read the old lines at all. Both come after the reading has gone well.

## Look first, or try?

`if (existsSync(path))` reads nicely, and for one small question it is fine. But it answers for this moment only. Between the look and the read, another program can remove the file, and then the read throws all the same. It also says nothing about broken text, so you need the `try` anyway. Trying and catching asks once, and the answer is always true.

## Common mistakes

- **An empty `catch`.** Every error becomes "first day", and one half-written file wipes out the register.
- **`writeFile` for the log.** Only the newest line is left.
- **Writing the log before reading the register.** The run fails, yet the log says that the cans were taken.
- **`taken[block] += cans`** for a block that is not there: `undefined + 5` is `NaN`, and JSON saves that as `null`.

## At work

Tools keep their settings in just this way: no file means the usual settings, a broken file means stop and say so.

## The whole solution

[[code-tabs]]
