## First the test, then the mending

A report tells what people saw. A test acts it out. Written **before** the mending, it proves two things: red on the old code says that you have understood the report, green on the new code says that it is over. A test written afterwards has never been seen red, and may test nothing.

Take the facts from the report: one place left, two people, the same moment. And: confirmed after 5 minutes, looked at 15 minutes later.

```js
const answers = await Promise.all([counter.hold("17:00", "Harsh"), counter.hold("17:00", "Kavita")]);
assert.deepEqual(answers.map((answer) => answer.status).sort(), [201, 409]);
```

`sort()`, because nobody promised who of the two is first.

## A clock in the hand of the test

Nobody waits twenty minutes for a test. `mock.timers` puts a clock in place of the real one, and it moves only when you say so:

```js
t.mock.timers.enable({ apis: ["Date"], now: new Date("2026-06-12T16:00:00+05:30") });
t.mock.timers.tick(5 * MINUTE);
```

Take only `Date`. If `setTimeout` is taken over too, the store waits for its 10 ms for ever. With `t.mock` the real clock is back after the test. Node 22 prints a warning that this part is experimental; that is no failure.

## Where the two faults were

**Mrs Desai.** `confirmed` was written into the store, but `isAlive` looked only at the age of the hold. One word mends it.

**The last place.** The old code reads the list, counts, and writes a new list. While it waits for the store, the second request reads the same old list. Both count one, and both write. So a change must wait until the change before it is written:

```js
let last = Promise.resolve();
function inTurn(change) {
  const mine = last.then(change);
  last = mine.catch(() => {});
  return mine;
}
```

Reading, counting and writing go into `inTurn` together. A confirmation reads and writes the list as well, so it takes its turn too. Otherwise its old list wipes out a hold made at the same moment.

This holds while one program serves the counter. With several, the database has to do it, with a transaction or a unique index.

## Common mistakes

- **Sending the second person away because the first is being served.** With two free places both must get one.
- **Reading once more after writing.** The gap becomes smaller, and the fault rarer and harder to find.
- **Mending what the report names and nothing beside it.** Ask where else the same step is made.

## The whole solution

[[code-tabs]]
