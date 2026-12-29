**Change `index.html`** so that each answer opens and closes under its question. Now all four answers show at once. No JavaScript is needed.

**Each of the four questions**, with its whole answer, becomes one `<details>`:

- The question moves from its `<h2>` into a `<summary>`, with the same words.
- The answer stays below it, inside the same `<details>`. The three things to bring stay a list.
- The order stays.

**When the page opens**, only the first part, "How do I ask for my bag?", is open. The other three are closed.

**In use:**

- A click on a question opens its answer; a second click closes it. Enter and Space do the same.
- Opening one part does not close another. All four can be open together.

**The red line** with "Call 139 now" is not part of any answer. It is always seen.

**Example.** At first nobody sees the price. A click on "What does it cost?" shows "The first 2 days are free. After that you pay ₹20 for each day."
