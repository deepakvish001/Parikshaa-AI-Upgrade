**`script.js` me function `showTrain(train)` poora karo** taaki poora board di gayi train dikhaye. Abhi sirf number badalta hai.

Board par `id` wale chaar elements: `#number`, `#train-name`, `#time`, `#platform`.

`train` jaise `{ number: "51108", name: "Narmada Express", time: "14:20", platform: "4" }`.

- `#number` me `train.number`. Ye likha hua hai; isi tarah karo.
- `#train-name` me `train.name`.
- `#time` me `train.time`.
- `#platform` me `train.platform`. Platform pata na ho to `train.platform` `""` hota hai, aur `#platform` khaali ho. Board khud `--` banata hai.

Aur kuch nahi badalta. Station ki ghadi wahi.

`page.js` page khulne par aur har `Next train` par function bulata hai.

**Example.** Page `Narmada Express`, `14:20`, platform `4` se khulta hai. Ek press ke baad `Satpura Passenger`, `14:45`, platform `1`.
