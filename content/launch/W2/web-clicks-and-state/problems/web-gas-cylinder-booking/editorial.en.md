## The idea

Between the click and the answer there is a time when anything can happen: a second click, a click on another card, an answer that says no. If the page only knows "booked" and "not booked", it has no word for this time. So give it one. Each card is in **one of four states**, and the state decides two things: how the card looks, and whether a click counts.

## Step by step

**1. One state for each card.** Inside the loop every card gets its own variable, so the cards cannot disturb each other:

```js
for (const card of cards) {
  let state = "ready";
}
```

**2. One function changes it.** It writes the state and everything that follows from it. No other line touches the card:

```js
function show(next, text) {
  state = next;
  card.dataset.state = state;
  line.textContent = text;
  button.textContent = LABELS[state];
  button.setAttribute("aria-disabled", String(state === "sending" || state === "booked"));
}
```

**3. The door comes first.** The click asks the state before it does anything:

```js
if (state === "sending" || state === "booked") return;
show("sending", "Waiting for the agency");
```

The state is `sending` **before** the request leaves. A second click, even a very fast one, runs after the first is finished, and it finds the door shut.

**4. The answer comes later.** You hand `sendBooking` a function and it returns at once. Your function runs when the agency answers, and calls `show` with `booked` or `failed`. It still knows its own `card`, because it was made inside that turn of the loop. `failed` is not behind the door, so another try needs no extra code.

## Why not `disabled`?

A disabled button also stops clicks, but whoever uses the keyboard is thrown off it in the middle of the work. `aria-disabled` tells a screen reader the same and leaves the focus there. But it is only a word: it stops **nothing**. The door in your code does that.

## Common mistakes

- **Only setting `aria-disabled`.** The button looks shut, and the double click still sends two requests.
- **One variable for all cards.** While the home kitchen waits, the tea stall cannot book.
- **Letting only `ready` through.** After a failure `Try again` is dead.

## The whole solution

[[code-tabs]]
