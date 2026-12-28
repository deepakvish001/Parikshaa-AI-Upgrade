The board at Rampur station shows one train at a time. Something is broken: only the train's number changes. **Finish the function `showTrain(train)` in `script.js`** so that the whole board shows the train it is given.

An element can have an `id`, a name that no other element on the page has. The board has four of them: `#number`, `#train-name`, `#time` and `#platform`. The `#` means "the element with this id", as in CSS.

`train` is an object, for example `{ number: "51108", name: "Narmada Express", time: "14:20", platform: "4" }`.

- `#number` shows `train.number`. This part is written for you. Read it, it is the pattern to follow.
- `#train-name` shows `train.name`.
- `#time` shows `train.time`.
- `#platform` shows `train.platform`. When the platform is not known yet, `train.platform` is `""`, and `#platform` must be empty. The board then draws `--` by itself.

Nothing else on the page changes. The station clock at the top stays as it is.

`page.js` calls your function when the page opens, and again each time someone presses `Next train`. The new train replaces the old one.

**Example.** The page opens with `Narmada Express`, `14:20`, platform `4`. After one press the board says `Satpura Passenger`, `14:45`, platform `1`.
