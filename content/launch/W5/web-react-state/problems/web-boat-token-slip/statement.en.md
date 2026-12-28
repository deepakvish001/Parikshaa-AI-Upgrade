At the river ghat, one person gives tokens and the boatman stands far away at the end of the jetty. A slip with the wrong number means a quarrel at the boat. **Make the component `TokenCounter` in `token-counter.jsx` work.** The other files are fixed. Keep the label, the options, the button and the id `slip`.

The component is given `lastToken`, the last token given before now, and a function `onCall`.

A click on **Give token**:

- gives the next token. After 40 comes 41, then 42.
- writes this token and the chosen place in `#slip`: `Token 41 to Fort`. Before the first click it says `No slip yet`.
- **800 ms after the click**, calls `onCall` once with the same text. The boatman's board then shows it.

A slip that is given does not change when another place is chosen. It changes only with the next click.

Clicks can come faster than 800 ms. Each click still calls its **own** token and place, in the order of the clicks.

**Example.** Fort is chosen. One click: the slip says `Token 41 to Fort` at once. The board is still empty, and shows `Token 41 to Fort` after 800 ms.
