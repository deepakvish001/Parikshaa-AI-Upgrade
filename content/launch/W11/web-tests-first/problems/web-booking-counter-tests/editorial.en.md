## Two kinds of tests

A test of **one function** is small and exact. When it is red, you know where to look, and an edge is easy to reach: `chargedKilos(2000)` is one line. A test of the **whole way** goes through `book`, as the clerk does. It says less about the place of a fault, but it is the only one that sees whether the pieces fit.

You need both. Four right functions can still make a wrong counter: `book` has the grams and the kilos in its hands, and may pass on the wrong one.

## The pieces: look for the edge

For each rule choose the value where a wrong version would give another answer:

- The exact kilo and one gram more: 2000 and 2001.
- PIN codes that differ in the second digit only. `"641001"` and `"682001"` both begin with 6, and still they are `far`.
- 20 kilos and 21 kilos for the label.
- 0 grams, the first weight that must be refused.

## The whole way: work the answer out by hand

Book a parcel of **3400** grams, not 3000. The charged kilos are 4, so it costs 40 + 3 × 15 = 85. If `book` charged by the weight itself, 3.4 kilos, it would say 76. With 3000 grams both ways say 70, and the bug hides.

Do not write `charge(chargedKilos(3400), "near")` as the expected value. A bug in `charge` would then be on both sides, and the two would agree. Write 85.

## Compare what is promised, and no more

Tests that are red on right code get switched off, and then they protect nobody. So take the known fields out of the booking:

```js
const { zone, kilos, rupees, labels } = book(parcel);
assert.deepEqual({ zone, kilos, rupees, labels }, { zone: "near", kilos: 4, rupees: 85, labels: [] });
```

Bring the labels into an order of your own with `labels.toSorted()`, and ask the error for its code:

```js
assert.throws(() => book({ ...parcel, grams: 0 }), { code: "BAD_WEIGHT" });
```

## Common mistakes

- **Only the pieces.** All green, and every light parcel asks for two people.
- **Only `book`, with easy parcels.** The edges inside are never tried.
- **The words of the error.** Someone mends a spelling and ten tests turn red.

## The whole solution

[[code-tabs]]
