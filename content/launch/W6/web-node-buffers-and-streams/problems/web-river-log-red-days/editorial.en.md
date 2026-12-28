## The idea

`readFile` puts the whole file into memory, and `split` then makes one more value for every line. A small log never shows it. A log of a year does: Node stops with "heap out of memory", and `try` cannot catch that.

But to answer the question you never need two lines at the same time. You need **the line in your hand and a few numbers about what came before**. Then a file of 15 MB and one of 9 GB need the same memory.

## Step by step

**1. A stream of lines.** `createReadStream` gives the file in pieces of 64 KB. `readline` makes lines of them, and `for await` hands them out one by one:

```js
const lines = createInterface({ input: createReadStream(file), crlfDelay: Infinity });
for await (const line of lines) { … }
```

`crlfDelay: Infinity` takes `\r\n` as one line end, even if a piece stops between the two.

**2. Decide what to remember.** The day we are in, whether it is red already, the run that goes on now, and the best run so far. Nothing else.

**3. A new day.** If the day before did not turn red, its run is over. That also handles a day without readings.

**4. A day turns red.** Only its first high reading matters. The run grows by one, and is compared with the best **at once**.

## Common mistakes

- **Splitting the pieces yourself.** A piece ends anywhere: `-140` becomes `-1` and `40`, and a quiet day turns red. Small files are one piece, so your tests stay green.
- **Comparing only when a run ends.** The last run of the file is ended by nothing.
- **`>=` for the best run.** Then the later of two equal runs wins.

## The whole solution

[[code-tabs]]
