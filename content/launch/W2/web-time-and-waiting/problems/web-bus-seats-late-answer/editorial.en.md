## The idea

Answers do not come back in the order in which you asked. So every question needs to know, when its answer arrives, whether it is still **the newest one**. Give each press a number, like a token at a counter. An answer may write on the page only if no later token has been handed out.

## Step by step

**1. Hand out a token.** One counter for the page, one constant for each call:

```js
const mine = ++latest;
```

`latest` moves on with every press. `mine` belongs to this call and never changes.

**2. Show the waiting state at once.** Set `aria-pressed` on all buttons, hide Try again, empty the seats. Do not disable the pressed button: a disabled button cannot keep the focus.

**3. Wait for whichever is first.**

```js
const seats = await Promise.race([askSeats(bus), noAnswer(10000)]);
```

`noAnswer(10000)` is a promise that resolves to `null` after 10 seconds. `Promise.race` takes the first result and ignores the other. So an answer after 14 seconds is dropped with no extra code.

**4. Look at the token, then write.**

```js
if (mine !== latest) return;
```

This one line stands after the `await` and before **anything** is written. It stops old answers and old "No answer" messages alike, because both come out of the same `await`.

**5. Try again and the focus.** Hiding the button that has the focus leaves the keyboard user nowhere. Move the focus to the chosen bus first, then ask.

## A walk through Pune, Pune

The first press gets token 1 and takes 6 seconds. The second gets token 2 and answers in 0.3 seconds with 3 seats, as one was sold. When the older list of 4 arrives, 1 is not 2, so it is dropped.

## Common mistakes

- **Comparing names.** `chosen === bus` looks right for Pune and Bhopal. For Pune, Bhopal, Pune the first Pune answer passes the test and brings back a sold seat.
- **A timer that nobody asks.** `setTimeout` for the message also needs the token test, or Nagpur's 10 seconds write over Surat.
- **Testing before the `await`.** At that moment every question is the newest. The test only means something after the wait.
- **Trusting the slow office.** Not being the newest and being too late are two different cases. Both must end in silence.

## The whole solution

[[code-tabs]]

In real apps you often also cancel the old request with an `AbortController`. That saves data, but the token idea is what keeps the page right.
