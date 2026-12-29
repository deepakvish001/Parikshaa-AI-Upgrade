**Write `script.js`** so that clicks pack the school bag of a class 6 child and it never weighs more than `4000` grams.

The page has seven buttons `.thing`; `data-grams` holds the weight. A thing in the bag has `aria-pressed="true"`, every other `aria-pressed="false"`. The bag starts empty.

**A click on a thing not in the bag**

- If the bag then weighs 4000 grams or less, it goes in. **Exactly 4000 is fine.**
- If it would weigh more, it stays out and `#weight` does not change. `#message` says what the bag would weigh: `Too heavy: that makes 4350 g`.

**A click on a thing in the bag** always takes it out.

**Two lines**

- `#weight` says what the bag weighs: `1700 g in the bag`, or `0 g in the bag` when empty.
- `#message` is empty again as soon as something goes in or comes out.

`scale.js` moves the needle.

**Example.** The bag holds 900, 800, 1300 and 750 grams, so 3750. The lunch box (600) is refused: `Too heavy: that makes 4350 g`. The geometry box (250) still fits: `4000 g in the bag`, and the message goes.
