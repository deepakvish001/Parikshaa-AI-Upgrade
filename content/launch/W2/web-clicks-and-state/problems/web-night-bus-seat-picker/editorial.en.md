## The idea

Three things on the page depend on which seats are picked: the colours, the summary and the limit. If each keeps its own notes, they will disagree one day. So let **one place** hold the truth, and read it again each time. The buttons already have such a place: `aria-pressed`.

## Step by step

**1. Ask the button.**

```js
const isPicked = (seat) => seat.getAttribute("aria-pressed") === "true";
```

This attribute is worth more than a class. A screen reader says "B3, toggle button, pressed", and the given CSS uses it for the green colour.

**2. Build the summary from the seats.** `seats` was made with `querySelectorAll`, so it is in the order of the page:

```js
const names = seats.filter(isPicked).map((seat) => seat.textContent);
```

A filter keeps the order. The names come out as `A1, B3` even when `B3` was clicked first, and nothing has to be sorted. The total is the number of names times the price.

**3. Decide before you change.** First find out what this click wants to do. Only a new pick can break the limit:

```js
const pick = !isPicked(seat);
if (pick && seats.filter(isPicked).length === MAX) {
  message.textContent = `You can pick at most ${MAX} seats`;
  return;
}
```

The `return` leaves everything as it was, which is what "changes nothing" asks for.

**4. Clear the message where the change happens.** After the test, set the attribute, empty the message and write the summary.

**5. The keyboard is free.** A real `<button>` turns Enter and Space into a `click`. No key event is needed.

## Common mistakes

- **Pushing names into a list.** The list has the order of the clicks, and it is a second truth to keep right.
- **Testing the limit first.** Then with three seats picked, no seat can be let go: the passenger is stuck.
- **A message that stays.** It says "at most 3" while two are picked, and people stop believing the page.
- **Only a class.** The seat looks green, but someone who cannot see the colour hears no difference.

## The whole solution

[[code-tabs]]
