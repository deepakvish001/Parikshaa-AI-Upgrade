A kabaddi coach chooses who starts. The rows move already, but nothing else follows. **Finish `playing-seven.jsx`.** The other files are fixed; `player-row.jsx` shows which buttons a row can have. Keep the ids and classes.

- **Two groups.** Players on the mat come first, then the bench, each in the order of `squad`.
- **The board.** `#count`, `#roles` and `#captain` always tell what is true now, written as at the start.
- **The mat holds 7.** On a full mat, **Send in** moves nobody. `#message` asks `Who comes out for Iqbal?`, his button becomes **Cancel**, and all buttons **Bring out** become **Swap out**.
- **Swap out** changes the two players. **Cancel**, or Escape on any button, ends the question. **Send in** of another player asks for that player instead. With no question, `#message` is empty.
- **Captain** makes a player on the mat the only captain; on the captain it leaves none. Whoever comes out is captain no more, also after coming back. Without one, `#captain` says `No captain`.
- **The focus** stays on the pressed player's button, wherever the row goes.

**Example.** Send in Dev: `7 of 7 on the mat` and `Raiders 3, Defenders 3, All-rounders 1`. Send in Iqbal, then Swap out Arun: Iqbal stands between Bhima and Gopal, and `Raiders 2, Defenders 3, All-rounders 2`.
