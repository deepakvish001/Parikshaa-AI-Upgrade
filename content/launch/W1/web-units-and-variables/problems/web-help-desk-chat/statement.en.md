Kabir left his tiffin box on a train and is writing to the lost property desk. The chat is one long page now, so to write he must scroll all the way down. **In `style.css`, give the list of messages the rest of the screen, and give the bubbles a widest size.** The other files are fixed.

- The header is `64px` high and the writing bar `72px`; both heights are given.
- `.messages` is exactly as high as what is left of the screen, on every screen and with any number of messages. The page itself does not scroll.
- The messages scroll up and down inside `.messages`.
- Count the height of the screen in `dvh`. This unit follows the address bar of a phone when it comes and goes. A line with `vh` before it, for old browsers, is welcome.
- A long `.bubble` leaves exactly `48px` of its row free, on a phone and on a laptop. The row is the space inside `.messages`. A short message stays as small as its words.

Example: on a screen 768 px high the list is 632 px high, because 768 − 64 − 72 = 632. When the row is 335 px wide, a long bubble is 287 px wide.
