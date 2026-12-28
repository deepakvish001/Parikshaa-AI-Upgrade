A teacher writes remarks for the reports. The draft should save itself, but it never does. **Write the hook `useDraft` in `use-draft.ts`.** The other files are fixed. Two hooks there already work:

- `useSettled(value, ms)` gives back `value`, but a new one only when it has stood still for `ms` milliseconds.
- `useLeaving(job)` calls the newest `job` when the component goes away.

`const { text, setText, status } = useDraft(saved, save)`

- `saved` is the remark the office has. `save(remark)` sends one, and `saved` is then that remark.
- `text` starts as `saved`, and `setText` changes it.
- `status` is `Saved` while `text` is the same as `saved`, otherwise `Not saved yet`.
- **1 second after the last change** the text is saved, once.
- **When the component goes away before that** (another pupil, or the page is closed) the text is saved at once, once.
- A text that is the same as `saved` is never sent: not at the start, not on leaving, not after going back to it within the second.

**The page's clock stands still.** Its buttons move it on, and `setTimeout` follows it. **School office** lists each save.

**Example.** Write `Reads well` for Asha: `Not saved yet`. Press 1 second later: the office has `Asha: Reads well`, and the status `Saved`.
