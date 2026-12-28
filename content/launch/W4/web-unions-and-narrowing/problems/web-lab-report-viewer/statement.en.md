Sehat Lab's page keeps `loading`, `error` and `report` in separate variables. They contradict each other: choose `Blood sugar`, then `Kidney`, and the old report stands below the new error. **Rebuild `viewer.ts` around one variable whose type cannot hold such a mix.** The other files are fixed; `reportCard` in `parts.ts` draws a report.

| Now | Status line | Panel |
|---|---|---|
| nothing chosen | `Choose a test.` | empty |
| waiting | `Loading Kidney…` | empty |
| failed | `Kidney did not open.` | the button `Try again` |
| open | `Kidney is open.` | the report alone |

- The chosen test's button has `aria-current="true"`, the others do not have the attribute.
- `Try again` asks for the same test and puts the focus on its button in the list. Nothing else moves the focus.
- An answer or a failure that comes after another test was chosen changes nothing.
- A report without values is still open.
- `ArrowDown` and `ArrowUp` still move through the list and stop at its ends.

**The types must agree.** No type error may be left. In `viewer.ts` write no `any`, no `as`, no `@ts-` comment, no `!` after a value, and no variables `loading` or `error`.

**Example.** Choose `Thyroid`, then at once `Blood sugar`: `Blood sugar is open.` stays, also when the slow Thyroid report arrives. **Bring the answers** brings slow ones at once.
