**Finish the function `showTrain(train)` in `script.js`** so that the whole board shows the given train. Now only the number changes.

The board has four elements with an `id`: `#number`, `#train-name`, `#time` and `#platform`.

`train` is like `{ number: "51108", name: "Narmada Express", time: "14:20", platform: "4" }`.

- `#number` shows `train.number`. This is written for you; follow the pattern.
- `#train-name` shows `train.name`.
- `#time` shows `train.time`.
- `#platform` shows `train.platform`. When the platform is not known, `train.platform` is `""`, and `#platform` must be empty. The board then draws `--` by itself.

Nothing else changes. The station clock stays.

`page.js` calls your function when the page opens, and on each `Next train`.

**Example.** The page opens with `Narmada Express`, `14:20`, platform `4`. After one press: `Satpura Passenger`, `14:45`, platform `1`.
