Devgaon has six water tanks. The litres are measured each morning, but on the page every tank looks empty. **Write `script.js`** so that each tank shows its water.

Each tank is an element with the class `tank`. `data-litres` is the water in it now, `data-holds` is the most it can hold.

For every tank:

- Work out how full it is in percent, rounded to the nearest whole number. After heavy rain a tank can measure more than it holds. It is then `100%`, never more.
- The element `.percent` inside the tank says it, for example `62%`.
- Set `--level` on the tank to the same value, for example `62%`. The name `--level` is a variable of the style sheet: `style.css` draws the water that high.
- **Below 25 percent** also set `--water` on the tank to `orangered`. From 25 percent up, leave `--water` alone and the water stays blue.

**One thing to watch.** `script.js` is loaded in the `<head>`, and you cannot change that. It runs before the browser has read the `<body>`, so at that moment there is no tank on the page. Your work must wait until the whole page has been read.

**Example.** The School tank has 1240 of 2000 litres: `62%`, blue. The Anganwadi tank has 90 of 500 litres: `18%`, orange-red.
