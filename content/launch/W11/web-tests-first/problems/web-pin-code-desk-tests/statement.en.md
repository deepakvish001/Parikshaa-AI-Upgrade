**Finish `pin-desk-test.js` with tests for what `pin-desk.js` gives and refuses.** It takes a pin code and finds the branch; it is given and right, and both its functions take a text.

**`cleanPin(text)`** takes out all spaces and gives the pin code: `"462 001"` becomes `"462001"`. A pin code is six digits, and the first is not `0`. For any other text the function **throws** an error whose `code` is `"BAD_PIN"`.

**`findBranch(text)`** looks into the register, which takes a moment, so it gives a **promise**:

| Text | What becomes of the promise |
|---|---|
| `"462001"` | resolves to `"New Market"` |
| `"452001"` | resolves to `"Rajwada"` |
| any other right pin code, such as `"781001"` | rejects, `code` is `"NO_BRANCH"` |
| not a pin code, such as `"46200"` | rejects, `code` is `"BAD_PIN"` |

The `code` is promised. The **message** and the **class** of an error are not: they may change any day.

**Finish `pin-desk-test.js`.** One test is there. Add tests for the refusals of `cleanPin`, and for what `findBranch` gives and refuses. A test may be an `async` function.

**How your tests are checked.** They must be green with every `pin-desk.js` that keeps these rules. With each copy that has one bug, for example a `cleanPin` that gives `null` for a wrong text, at least one test must be red.
