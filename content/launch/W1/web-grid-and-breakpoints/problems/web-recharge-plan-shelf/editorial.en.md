## The idea

Each card can line up its own parts. But a card knows nothing about its neighbour, so two prices meet only by luck. The parts of all cards in a row need **the same rows**. The shelf owns those rows, and each card borrows them: that is `subgrid`.

## Step by step

**1. The shelf.** Columns and space between cards, as you know it:

```css
.shelf { display: grid; gap: 24px; }
```

Two media queries at 600 px and 960 px set 2 and 4 columns.

**2. The card takes six rows of the shelf.** One for each part:

```css
.plan {
  display: grid;
  grid-row: span 6;
  grid-template-rows: subgrid;
  row-gap: 10px;
}
```

`span 6` makes the card cover six rows. `subgrid` says: do not make rows of my own, use those six. Now the row for prices is one row for all cards that stand side by side, and its height comes from the highest of them. The next line of cards uses six new rows, so it is measured for itself.

**3. Two different gaps.** A subgrid takes over the gap of its parent, here `24px`. That is right between cards and too much inside one. A `row-gap` of its own on `.plan` changes only the inside.

**4. A missing part.** Without help, the parts of a card fill the rows one after the other. In a card with no offer, the list would then slide into the offer row. So tell the parts after it where they belong:

```css
.perks { grid-row: 4; }
.small { grid-row: 5; }
.choose { grid-row: 6; }
```

Inside the card the numbers count from the card's own first row. That is why the same rule works in every line of cards.

When no card in a row has an offer, as on a phone, that row is empty but the gaps around it stay. In our page the space there is 34 px. That is a small price for one simple rule.

**5. The states.** The radio is deep inside the card, and `:has()` lets the card look at it:

```css
.plan:has(:checked) { background: #fff3e8; border-color: #e4572e; }

.plan:has(:focus-visible) { outline: 3px solid #12263a; outline-offset: 3px; }
```

An outline takes no space, so the card does not move when it gets the focus.

## Common mistakes

- **`margin-top: auto` on the button.** The buttons line up, because they stand at the bottom. Prices, lists and small print still begin wherever the text above them ends.
- **Heights in pixels.** You can measure the full packs at 1024 px and write the numbers down. The top-ups have a longer name, which then runs into the price. On a tablet the numbers leave holes.
- **No fixed row after the offer.** Then Student Saver's list stands beside the other cards' offers.
- **The outline only on the radio.** The task asks for the whole card, which is much easier to find on a counter screen.

## The whole solution

[[code-tabs]]
