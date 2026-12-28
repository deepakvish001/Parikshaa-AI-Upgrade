## The idea

The page says the same thing in many places: the chip, the button `#drop`, six cards and the badge. But there is only **one fact** behind them: which duty is Asha's. Keep that fact in one variable. Then write one function that draws the whole page from it. A click changes the variable and calls the function, nothing else.

## Step by step

**1. The one fact.** It is a card, or `null` when she has no duty:

```js
let mine = null;
```

**2. Draw every card, not only the clicked one.** Each card asks the same question: am I the one?

```js
for (const slot of slots) {
  const isMine = slot === mine;
  const needs = Number(slot.dataset.needs) - (isMine ? 1 : 0);
  slot.setAttribute("aria-pressed", String(isMine));
  slot.querySelector(".need").textContent = needs === 0 ? "Full" : `Needs ${needs}`;
}
```

The old card needs no special care. It is no longer `mine`, so it gets `"false"` and its full number back. `data-needs` itself never changes: we only read it.

**3. Draw the rest.** `drop.hidden = mine === null`, and one `if` for the two texts.

**4. Clicks only say what is new.** All three ways go through the same small function:

```js
function choose(slot) {
  mine = slot;
  draw();
}
```

A click on a card is `choose(slot === mine ? null : slot)`, and `#drop` is `choose(null)`. If tomorrow a fourth place shows the duty, you add one line to `draw`, and every click is right at once.

## Common mistakes

- **Changing only what was clicked.** `#drop` empties the header and the badge, but the card stays marked. With several clicks and several places, one is soon forgotten.
- **Counting down on the page.** If you take 1 away from the number each time, somebody has to add it again. After a few changes it is wrong. Work it out from `data-needs` every time.
- **Comparing the place.** Two cards are called Gate. Compare the cards themselves, not their names.
- **Forgetting her own card.** A second click there must give the duty up.

## The whole solution

[[code-tabs]]
