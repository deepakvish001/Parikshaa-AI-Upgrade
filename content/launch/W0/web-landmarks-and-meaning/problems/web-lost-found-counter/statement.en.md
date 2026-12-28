People at the lost and found counter of Devgaon Junction are in a hurry, and most have only one question. Today the page shows all four answers at once. **Change `index.html`** so that each answer opens and closes under its question. You do not need any JavaScript.

**Each of the four questions**, with its whole answer, becomes one `<details>` element:

- The question moves from its `<h2>` into a `<summary>`, with the same words. It is always seen.
- The answer stays below it, inside the same `<details>`. The three things to bring stay a list.
- The order stays the same.

**When the page opens**, only the first part, "How do I ask for my bag?", is open. The other three are closed.

**When someone uses it:**

- A click on a question opens its answer. A second click closes it. The Enter and Space keys do the same.
- Opening one part does not close another. All four can be open together.

**The red line** with "Call 139 now" is not a part of any answer. It is always seen, also when all four are closed.

**Example.** The page opens, and nobody sees the price yet. A click on "What does it cost?" shows "The first 2 days are free. After that you pay ₹20 for each day."
