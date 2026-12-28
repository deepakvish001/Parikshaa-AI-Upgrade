People look for their name in the chart of the Narmada Night Express. After a few berths nobody knows any more which coach they are reading. **In `style.css`, make each coach name stay in sight while its berths pass.**

The HTML is fixed. Each coach is a white card, `.coach`, with a yellow heading `.coach-name` and then its rows, `.berth`. The blue bar `.top` is done and `56px` high.

- Before scrolling, every name is at the top of its card.
- When its card scrolls up, the name stops right under the blue bar, `56px` from the top of the screen, and the berths pass behind it.
- A name never leaves its own card: S1 goes away with its card, and S2 takes the place.
- The cards keep their round corners of `18px`. Neither the yellow heading nor the last berth sticks out of them.
- The space of `28px` between the cards stays.
- All this holds from 320 px up, and the page never scrolls sideways.

You may also change the lines given in `style.css`. One of them stands in your way.

For example, on a phone with berth 9 of S1 in the middle of the screen, the yellow S1 strip lies directly under the blue bar.
