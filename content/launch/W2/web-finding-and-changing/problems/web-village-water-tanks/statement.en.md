**Write `script.js`** so that each of the six water tanks shows its water.

Each tank is an element with class `tank`. `data-litres` is the water now, `data-holds` the most it can hold.

For every tank:

- Work out how full it is in percent, rounded to the nearest whole number. A tank measuring more than it holds is `100%`, never more.
- Its element `.percent` says it, for example `62%`.
- Set `--level` on the tank to the same value, for example `62%`. It is a style sheet variable: `style.css` draws the water that high.
- **Below 25 percent** also set `--water` on the tank to `orangered`. From 25 percent up, leave `--water` alone and the water stays blue.

`script.js` is loaded in the `<head>`, and you cannot change that. It runs before the browser has read the `<body>`, so no tank is on the page yet. Your work must wait until the whole page has been read.

**Example.** The School tank has 1240 of 2000 litres: `62%`, blue. The Anganwadi tank has 90 of 500 litres: `18%`, orange-red.
