## First a red test

It is tempting to open `stock.js` at once. The interviewer asked for something else: a test that shows the fault. So I played the store-keeper's Monday. The stock is 15 kg of good ghee, and I ask for 20:

```js
const before = (await ask("/stock/ghee")).data;
assert.equal((await ask("/stock/out", { item: "ghee", kg: 20 })).status, 409);
assert.deepEqual((await ask("/stock/ghee")).data, before);
```

The status was right. The **last** line was red: 0 kg, no batches. A test that stops at the status would have been green, and would have told me that all is well. That is the first lesson of this round: after a refusal, look at the shelf again.

Tuesday went the same way. `-5` got `200`, and 15 kg became 20.

## Then the cause

Now I know what I am looking for. In `give`:

```js
for (const batch of usable(item)) {
  const taken = Math.min(batch.kg, missing);
  batch.kg -= taken;
  …
}
return false;
```

It takes first and finds out afterwards. When the last batch is empty and 5 kg are still missing, it says `false`, and nobody puts anything back. The repair asks first:

```js
if (left(item) < kg) return false;
```

For Tuesday the store is not to blame. It was asked for less than nothing. The door is in `routes.js`: `kg === 0` stops zero and lets everything below it through. `!(kg > 0)` stops both.

Both tests turned green, and only now do I trust the repair, because I have seen them red.

## A test for each rule

The interviewer runs my tests on broken apps that I never see. So every rule needs its own question, asked **at the edge**, for that is where a broken app differs from a right one:

- All 15 kg go: that catches `<=` in the place of `<`.
- Curd that is good till today, beside curd that was good till yesterday.
- Exactly the least is not low, one kilo under it is.
- Two batches, the later one written first, or else the order is right by luck.
- `-5`, `0`, `"5"`, and no `kg` at all.

## Why other test files are not enough

- **Only the two reports.** Both faults are caught. An app that hands out spoiled curd is green.
- **Printing `FAILED`.** The screen is for people. The machine that runs the tests reads the exit code, and 0 means good. `node:test` sets it for us.
- **Comparing the error's words.** Another right app says it differently, and my test calls it broken. Status and data were promised, the words were not.

One thing more: a test that leaves its server open never ends. `t.after(() => server.close())` closes it when the test goes wrong too. A `close()` in the last line would be skipped by the first red `assert`.

## How to see it sooner

Whenever code takes something in a loop and may say "no" in the end, ask what has changed by then. Check first, change after. And when a report comes, write it down as a test before you read the code: it is the one moment when you know what is wrong and do not yet know why.

## The whole solution

[[code-tabs]]
