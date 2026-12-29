**Finish `components/stall-saver.tsx` so that saved stalls are still there when the page is opened again.** Keep them in the browser's `localStorage`: a small store that stays when the page is closed.

`localStorage` exists **only in the browser**. A client component is drawn twice, first on the server for the HTML, then in the browser. Its first drawing in the browser must be the same as the server's, or React reports an error.

- A press on `Save stall 11` saves the stall, the next press lets it go. The button has `aria-pressed`, `true` or `false`, and the line on top counts: `Saved: 1`. This works already.
- When the page is opened again, the saved stalls are pressed and counted as before. A stall that was let go stays let go.
- Pressing one more stall after that keeps the older ones.
- The server cannot know what you saved. Its HTML shows all stalls, none pressed, and `Saved: 0`. The saved ones appear as soon as the page wakes in the browser.
- The page throws no error, neither on the first visit nor on a later one.

**Example.** Save stalls 4 and 42 and open the page again: it says `Saved: 2`, and these two are pressed.
