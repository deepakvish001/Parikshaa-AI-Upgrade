Pinky drops coins into her clay gullak. A coin needs 500 ms to fall, and only then it counts. When she is quick, coins get lost. **Make the component `Gullak` in `gullak.jsx` count every coin.** The other files are fixed. `fall(landed)` from `fall.js` lets one coin fall and calls `landed` when it is down. Keep the ids and the words on the buttons.

- `#saved` shows the rupees inside, like `₹8`.
- `#coins` shows how many coins are inside: `0 coins`, `1 coin`, `3 coins`. It moves together with the rupees.
- **Drop ₹1**, **Drop ₹2** and **Drop ₹5** drop one coin each. A click while other coins are still falling counts as well.
- **Drop one of each** drops three coins at once, ₹1, ₹2 and ₹5. All three count.

The gullak starts with `savedRupees` and `savedCoins`. Pinky's own is empty. The other button brings Dadi's, with ₹120 in 31 coins.

**Example.** Start with Pinky's empty gullak. Click `Drop one of each` and at once `Drop ₹5`. When all have landed, it says `₹13` and `4 coins`.
