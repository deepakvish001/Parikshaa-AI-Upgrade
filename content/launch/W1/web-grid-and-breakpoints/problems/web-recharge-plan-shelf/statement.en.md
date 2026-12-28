In Meena's shop people compare recharge plans from left to right, so prices must stand beside prices. **Lay out both shelves (`.shelf`) in `style.css`.** The HTML is fixed.

| Screen width | Cards (`.plan`) in a row |
|---|---|
| less than 600 px | 1 |
| 600 px to 959 px | 2 |
| 960 px or more | 4 |

Cards are equally wide, `24px` apart, across and down.

Each card holds, in this order: `.name`, `.price`, `.offer`, `.perks`, `.small`, `.choose`. **In one row of cards, each part starts on the same line in every card**, and the `.choose` buttons and the cards end on one line too.

- Between two parts there is `10px`, measured from the longest text of that part in the row. Each row of cards is measured for itself; nothing overlaps.
- Some cards have no `.offer`. If a neighbour has one, the place stays empty and the other parts keep their lines. If no card in the row has one, a little extra space there is fine.

States of a card:

- its radio button is checked: background `#fff3e8`, border colour `#e4572e`
- the keyboard focus is on its radio button: the whole card has an outline, `3px`, solid, `#12263a`

Example: at 1024 px, Student Saver has no offer, yet its list starts on the same line as the list of Daily Lite.
