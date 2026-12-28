A school checks its question papers before printing. **Finish `checker.ts`**, so that a wrong paper is never shown and the teacher reads where it is wrong. The other files are fixed; `paper.ts` holds the types, `PaperError` and `paperView`.

`checkPaper` throws a `PaperError` at the first fault: `title` before `sections`, a section's `name` before its `questions`, `text` before `marks`, and one question or section to its end before the next. The message is the place and `should be an object`, `a list`, `a text` or `a number`:

- `paper should be an object`
- `sections[1].questions[0].marks should be a number`

Empty texts, empty lists and `0` marks are fine.

| What happened | `#fault` |
|---|---|
| a fault in the paper | its message |
| not JSON | `This is not JSON.` |
| `readPaper` threw an `Error` | `The paper did not open: the drawer is locked`, with its message |
| it threw something else | `The paper did not open.` |

- **Good paper:** `paperView` in `#paper`, `#fault` empty, the focus stays.
- **Anything else:** `#paper` empty, the focus on `#fault`. Escape there empties it and puts the focus back on the button that was pressed.

Keep the parsed value as `unknown`. Write no `any`, no `as`, no `@ts-` comment and no `!` after a value.

**Example.** **Class 6 Maths** shows `Total marks: 8`. **Class 7 Science** gives the second message above.
