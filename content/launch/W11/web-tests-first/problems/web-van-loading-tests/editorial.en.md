## The way of thinking

You cannot try every list of parcels. So ask where the answer **changes**. Between 20 and 30 kilos nothing happens. Between 100 and 101 a parcel stops going. Mistakes live at such places, because that is where somebody chose between `<` and `<=`.

For each limit take these cases:

- **none**: an empty list
- **one**: a single parcel
- **the limit**: exactly 5 parcels, exactly 100 kilos
- **one past it**: 6 parcels, 101 kilos

A test with 150 kilos is not wrong, but it cannot tell a limit of 100 from a limit of 105.

## A table of cases

Nine tests that differ only in their data are nine copies of the same lines. Put the data in a list and let a loop make the tests:

```js
for (const { name, kilos, goes, waits } of cases) {
  test(name, () => {
    const parcels = kilos.map((weight, i) => ({ id: `P${i + 1}`, kilos: weight }));
    assert.deepEqual(loadVan(parcels), { goes, waits });
  });
}
```

Now a new case is one line, and one can read down the table and see what is missing. Each line still becomes a test with its own name, so the report says which case is broken.

## One bug, one test that sees it

How do you know that a test is worth something? Copy `load.js`, break one rule in it, and look: a test must turn red.

| Change in the copy | The case that sees it |
|---|---|
| `<` becomes `<=` for the 5 parcels | the sixth parcel waits |
| `<=` becomes `<` for the 100 kilos | exactly 100 kilos goes |
| the first parcel always goes | one parcel of 101 kilos |
| no `waits` for an empty list | no parcels |

If nothing turns red, you have found a missing test, before a customer finds the bug.

## Common mistakes

- **Only cases far from the limit.** They are green with nearly every bug.
- **Comparing only `goes`.** A parcel that is lost from both lists, or a `waits` that is missing, goes unseen. Compare the whole answer.
- **Forgetting the empty day.** Many programs fail on a list with nothing in it.
- **Working out `goes` in the test with the same loop as `load.js`.** Then the test repeats the bug. Write the answer by hand.

## The whole solution

[[code-tabs]]
