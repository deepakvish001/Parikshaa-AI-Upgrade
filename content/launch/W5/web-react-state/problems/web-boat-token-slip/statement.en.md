At the river ghat, one person gives tokens. The boatman stands far away on the jetty, and a runner tells him each token. A wrong number means a quarrel. **Make the component `TokenCounter` in `token-counter.jsx` work.** The other files are fixed. Keep the label, the options, the button and the id `slip`.

The component gets `lastToken`, the last token given so far, and a function `onCall`. `sendRunner(arrived)` from `runner.js` sends a runner and calls `arrived` when he is at the boat.

A click on **Give token**:

- gives the next token. After 40 comes 41, then 42.
- writes this token and the chosen place in `#slip`: `Token 41 to Fort`. Before the first click it says `No slip yet`.
- sends **one runner**. When he arrives, call `onCall` once with the same text. The boatman's board then shows it.

A slip that is given does not change when another place is chosen. It changes only with the next click.

Several runners can be on the way. Each brings his **own** token and place.

The button **Runner arrives** is ready. It ends the walk of all runners, in the order in which they left.

**Example.** Fort is chosen. One click: the slip says `Token 41 to Fort`, and the board is still empty. Press `Runner arrives`: the board shows `Token 41 to Fort`.
