A revision card has a verse on its front and the meaning on its back. **Write `turn.css` and `turn.js`** so that it turns over. The rest is given; `deck.js` writes the verses.

**One card.** `#front` and `#back` lie in the same place and have the same size, as high as the longer one needs. Everything fits inside, also on phones.

**Turning**

- "Turn the card" turns it over, and back at the next press. Its `aria-pressed` is `"true"` while the back is up, else `"false"`.
- `#card` itself turns by `transform`, with a transition of `0.6s`. The back can be read, not mirrored.
- When the turn is over, the side turned away has `visibility: hidden`, so Tab does not find its button.

**Keys and focus**

- Escape, from anywhere, turns the card to its front and puts the focus on "Turn the card". If the front is up already, Escape does nothing.
- "Next verse" always shows the front. The focus stays on the button pressed.

**Less motion.** For visitors with `prefers-reduced-motion: reduce` the sides change at once: `#card` has no transition. Try it with the radio buttons.

**Example.** Press "Turn the card": the meaning is seen, and Shift+Tab goes to "I knew it". Press Escape: the verse is back, and the focus is on "Turn the card".
