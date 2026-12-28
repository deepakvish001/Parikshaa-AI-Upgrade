Lata Tai sends the same tiffin every day, unless you tell her something else by 9. The page shows your usual box, but its buttons do nothing yet. **Make the component `TiffinBox` in `tiffin-box.jsx` work.** The other files are fixed. Keep the ids `slip` and `usual` and the names of the buttons.

Today's box starts as the usual box. Each button changes one thing and leaves the rest as it is:

- **One roti more** and **One roti less** change the rotis by one. The number stays from 1 to 6: at 1 the button for less is disabled, at 6 the button for more.
- **Half rice** or **Full rice**, **Mild** or **Hot**: one of each pair is chosen.
- **Pickle** puts the pickle in, and at the next click takes it out.

The chosen buttons have `aria-pressed="true"`, the others `"false"`. This holds for Pickle too.

`#slip` always says today's box, in the words of `inWords` from `box.js`. `#usual` always says the usual box, whatever you choose today.

**Back to my usual** makes today's box the usual one again.

**Example.** At the start the slip says `3 rotis, half rice, mild, no pickle`. Click Full rice: `3 rotis, full rice, mild, no pickle`. Then click Hot: `3 rotis, full rice, hot, no pickle`.
