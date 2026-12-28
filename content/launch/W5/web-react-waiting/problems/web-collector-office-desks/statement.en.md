A collector's office has three desks, and each asks the server for its papers. Now one bad answer empties the whole page. **Change `desk-boundary.tsx` and `desk.tsx`** so that a desk fails alone. In React only a class can catch what its children throw. Keep ids, headings and labels.

- **Waiting.** A desk shows `Opening the desk…` until its papers are there.
- **Failed.** The answer is an error, or it holds a broken paper that makes `PaperRows` throw. Both times that desk alone shows `Licences could not be opened.` (its own name) with `role="alert"`, and a button **Try again**.
- **Try again** asks for this desk only, afresh. The message goes and the desk waits. It may fail again, and work later.
- **Another district** asks all three desks again, a failed one too. The message goes here too.
- **Nothing else is lost.** On Try again, open papers in other desks stay open. The text of every note always stays, also in the failed desk.

The practice line holds the answers and lets you choose how each desk answers. Submit does not pass with a type error.

**Example.** Let the answers through: only Licences shows its message. Choose `well` for Licences, press Try again and let the answer through: `Tea shop at the bus stand` is there.
