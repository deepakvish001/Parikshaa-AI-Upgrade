## The idea

A table has a rule that a single line does not: the first row can only be printed when the **last** one is known, because the last may be the longest. So the program works in three rounds: read everything, measure, print. And it talks on two channels. What goes to the wall is on standard output; what the librarian should know is on standard error.

## Step by step

**1. Where the text comes from.** `const [file = "-"]` turns "no name" into `-`, so there is one case less. `readFileSync(0)` reads standard input to its end.

**2. Sort out the lines.** Split at `;`, and `trim` each field. That also takes away the `\r` that a Windows file leaves at the end of the line. Go over **all** lines with `entries()`, so that `i + 1` is the number the librarian sees in the editor.

**3. Measure.** The headings are a row like any other:

```js
const widths = HEADINGS.map((_, at) => Math.max(...rows.map((row) => row[at].length)));
```

With the headings in `rows`, an empty list needs no special case: the widths are then those of the headings.

**4. Pad and print.** `padEnd` puts the spaces after a text, `padStart` before a number, so that ones stand under ones. `join("  ")` makes the gap.

**5. Say how it went.** Some lines were unusable, but the table is still useful. So print it, and let the exit code speak: 3 here means "there is a table, but it is not whole". A script can stop at that, and a person can go on. `process.exitCode = 3` sets the code and lets the program end by itself.

## Common mistakes

- **Fixed widths** such as `padEnd(20)`. They hold until the first title of 21 letters.
- **Tabs.** A tab jumps to the next stop of eight, so a long title moves its row one stop further than the others.
- **`console.log` for the skipped lines.** On the screen it looks fine; `> wall.txt` puts the complaints on the wall.

`length` is right for English letters. In Hindi script a matra has a length of its own and no width, so such a table needs a package like `string-width`.

## The whole solution

[[code-tabs]]
