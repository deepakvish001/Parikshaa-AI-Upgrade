**In `style.css`, give the message list the rest of the screen, and the bubbles a widest size.** The other files are fixed. It is a chat with the lost property desk.

- The header is `64px` high and the writing bar `72px`; both are given.
- `.messages` is exactly as high as what is left of the screen, on every screen and with any number of messages. The page itself does not scroll.
- The messages scroll up and down inside `.messages`.
- Count the screen's height in `dvh`. This unit follows a phone's address bar. A line with `vh` before it, for old browsers, is welcome.
- A long `.bubble` leaves exactly `48px` of its row free, on phone and laptop. The row is the space inside `.messages`. A short message stays as small as its words.

Example: on a screen 768 px high the list is 632 px high, because 768 − 64 − 72 = 632. When the row is 335 px wide, a long bubble is 287 px wide.
