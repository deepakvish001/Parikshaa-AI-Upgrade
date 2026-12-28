## The way of thinking

A test is a question whose answer you already know. You know from the table that 1200 g costs ₹75. So you ask the code, and compare. If somebody breaks the rule next month, the test tells them at once, without anybody weighing a parcel.

The table has three rows, so there are three rules, and each needs a question of its own. A test of 300 g knows nothing about 4500 g.

## One test, three steps

```js
test("a parcel of 1200 g costs 75 rupees", () => {
  const grams = 1200;                  // prepare

  const charge = parcelCharge(grams);  // do

  assert.equal(charge, 75);            // compare
});
```

The `75` comes from the **table**, never from running the code and copying what it prints. A copied answer only proves that the code does what it does.

The **name** is what you read when the test is red. "a parcel of 1200 g costs 75 rupees" says what is broken; "test 2" says nothing.

## What a red test looks like

Let the middle row be lost, and the report has these lines:

```text
not ok 2 - a parcel of 1200 g costs 75 rupees
    40 !== 75
```

First what came out, then what you wanted. That is why the code's answer stands first in `assert.equal`. The program also ends with an exit code that is not `0`, and that is how other programs learn that something failed.

## Common mistakes

- **Calling, but not comparing.** `console.log(charge)` prints a number, and nobody checks it. A test without an `assert` is green as long as the code does not crash.
- **Asking too little.** `assert.ok(charge > 75)` is also happy with ₹195. If you know the exact answer, compare with it.
- **`node:assert` without `/strict`.** Its `equal` compares with `==`, so the text `"75"` passes for the number `75`. With `node:assert/strict` it does not.
- **Reading the wrong row.** Then the test is red on right code. When a test fails, ask both questions: is the code wrong, or is the test?

## The whole solution

[[code-tabs]]
