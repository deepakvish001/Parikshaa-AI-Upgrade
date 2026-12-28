## The idea

`setTimeout` starts a small alarm that rings once. The page must never have **two alarms** running for one geyser. So keep the alarm's number in a variable, and cancel the old alarm before every new one.

## Step by step

**1. Remember the alarm.** `setTimeout` gives back a number. It is the only way to cancel that alarm later, so it lives outside the functions:

```js
let timer;
```

**2. Switching off is one job.** The button and the alarm both end the turn, so both use the same function:

```js
function switchOff() {
  clearTimeout(timer);
  show(false);
}
```

`clearTimeout` with an alarm that has already rung, or with `undefined`, does nothing and gives no error. No `if` is needed.

**3. Switching on cancels first.**

```js
function switchOn() {
  clearTimeout(timer);
  show(true);
  timer = setTimeout(switchOff, 2000);
}
```

Follow the example: the first press sets an alarm for 2 seconds. The second press, at 1.5 seconds, cancels it and sets a new one for 3.5 seconds. Only one alarm is ever waiting.

Note `setTimeout(switchOff, 2000)`: we hand over the function. With `switchOff()` it would run at once.

## Common mistakes

- **Not cancelling at all.** Every press leaves its own alarm. The first one rings at 2 seconds and stops a turn that began at 1.5.
- **Ignoring the second press.** Then the 2 seconds are counted from the first press, not from the last.
- **"Off now" only changes the text.** It looks right, until someone switches on again quickly. The forgotten alarm is still waiting, and it ends the new turn too early.
- **`let timer` inside the click function.** Each click then has its own variable and cannot see the older alarm.

## The whole solution

[[code-tabs]]
