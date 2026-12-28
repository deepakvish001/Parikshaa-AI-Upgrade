## Every line, and yet nothing

Run the given tests with `node --test --experimental-test-coverage counter-test.js`: 100 per cent of the lines of `counter.js`. Then change `hour < 18` to `hour <= 18`, and they are still green. **Covered** means that a line was run. It does not mean that anyone looked at what came out. A better question for a suite: which bug could I put in without a test turning red?

## Why a test is red only sometimes

The code is the same, so the difference comes from outside. In the given tests there are four such things:

| The test takes | So it is red |
|---|---|
| the time of the machine | at night, on Sundays |
| a fixed wait of 50 ms | when the machine is slow |
| the order of the board | when another right version sorts differently |
| the token of the test before | when that test is changed or removed |

A test like this does harm. After the third false alarm nobody reads the red any more.

## The test sets the time

```js
t.mock.timers.enable({ apis: ["Date"], now: new Date("2026-06-10T18:00:00+05:30") });
```

Now you can ask for the moments that matter: 09:59:59 and 10:00:00, 17:59:59 and 18:00:00, a Saturday and a Sunday. Write `+05:30` each time. Without it the text means the zone of the machine, and in New York it is another moment.

`tick` lets a closed counter open within one test. That is how you see that a refusal uses up no number.

## Wait for the thing, not for a time

```js
async function eventually(check) {
  const limit = performance.now() + 1200;
  while (true) {
    try {
      return await check();
    } catch (error) {
      if (performance.now() > limit) throw error;
      await wait(10);
    }
  }
}
```

On a quick machine it is done in a moment, and a slow one gets its time. The limit makes sure that a board which never comes right turns the test red. It uses `performance.now()`, since `Date.now()` stands still while the test holds the clock.

## Common mistakes

- **A longer sleep.** Every run gets slower, and the next slower machine is red again.
- **Working out the expected answer from today's hour.** Then the test repeats the rule of the code, and its bug too.
- **Running a red test again until it is green.** The cause stays.

## The whole solution

[[code-tabs]]
