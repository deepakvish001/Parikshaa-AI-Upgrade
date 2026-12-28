The bag of a child in class 6 may weigh at most `4000` grams. **Write `script.js`** so that clicks pack the bag and it never gets too heavy.

The page has seven buttons `.thing`. `data-grams` holds the weight. A thing in the bag has `aria-pressed="true"`, every other one has `aria-pressed="false"`. At the start the bag is empty.

**A click on a thing that is not in the bag**

- If the bag then weighs 4000 grams or less, the thing goes in. **Exactly 4000 is fine.**
- If it would weigh more, the thing stays out and `#weight` does not change. `#message` says what the bag would weigh: `Too heavy: that makes 4350 g`.

**A click on a thing in the bag** takes it out, always.

**The two lines**

- `#weight` says what the bag weighs now: `1700 g in the bag`, or `0 g in the bag` when it is empty.
- `#message` is empty again as soon as something goes in or comes out.

The needle on the scale moves by itself, `scale.js` does that.

**Example.** The bag holds things of 900, 800, 1300 and 750 grams, so 3750. The lunch box (600) is refused: `Too heavy: that makes 4350 g`. The geometry box (250) still fits: `4000 g in the bag`, and the message goes away.
