Pinky drops coins into her clay gullak. Its neck is narrow: a coin sticks there and counts only when it falls in. When several coins are stuck, some get lost in the count. **Make the component `Gullak` in `gullak.jsx` count every coin.** The other files are fixed. `fall(landed)` from `fall.js` puts one coin into the neck and calls `landed` when it falls in. Keep the ids and the words on the buttons.

- `#saved` shows the rupees inside, like `₹8`.
- `#coins` shows how many coins are inside: `0 coins`, `1 coin`, `3 coins`. It moves together with the rupees.
- **Drop ₹1**, **Drop ₹2** and **Drop ₹5** put one coin each into the neck, also while other coins are stuck there.
- **Drop one of each** puts in three coins at once, ₹1, ₹2 and ₹5. All three count.

The green button **Shake the gullak** is ready. It lets all stuck coins fall in.

The gullak starts with `savedRupees` and `savedCoins`. Pinky's own is empty. The other button brings Dadi's, with ₹120 in 31 coins.

**Example.** Start with Pinky's empty gullak. Click `Drop one of each`, then `Drop ₹5`, then `Shake the gullak`. It says `₹13` and `4 coins`.
