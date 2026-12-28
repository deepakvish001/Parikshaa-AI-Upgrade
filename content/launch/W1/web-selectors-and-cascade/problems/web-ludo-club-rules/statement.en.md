The Sunday Ludo Club hangs its rules on a wall of cards. Each card is `.rules`. **In `style.css`, give the cards the look below, with every rule written inside the one `.rules { }` block that is there.** Nothing outside the cards changes.

| What | Look |
|---|---|
| `h2` in a card | color `rgb(159, 29, 53)` |
| A card that itself has the class `star` | background `rgb(255, 243, 209)`, border colour `rgb(196, 132, 0)` |
| Anything with the class `star` inside a card | color `rgb(133, 72, 0)`, `font-weight: 700` |
| The button in a card, while it has the focus, by a click or by a key | color `rgb(255, 255, 255)`, background `rgb(35, 58, 140)` |
| `h2` of a card that itself has the class `read` | color `rgb(84, 90, 117)`, a line through it |

The button "Mark as read" puts the class `read` on its card and takes it off again.

**What you need.** A rule may stand inside another rule. There, `&` means the outer selector, and the space decides:

```css
.shelf {
  p { … }        /* a p inside a shelf */
  &.tall { … }   /* a shelf that is itself tall */
  & .tall { … }  /* something tall inside a shelf */
}
```

**Example.** "Tea break" is a starred card, so the card is yellow. In it only one line is starred, and only that line is brown and bold.
