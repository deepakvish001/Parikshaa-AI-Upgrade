**Write `script.js`** so that each click on `Next station` takes the sign one station further.

`data.js` holds the list `STATIONS` with 6 names, in order. At the start the sign shows the first, `Clock Tower`.

**Each click on `#next`**

- `#station` shows the name of the next station in `STATIONS`.
- `#note` stays `Mind the doors` while another station is to come.
- When the sign reaches the last station, `#note` says `Last stop, please get down`, with that same click.

**After the last station** a click changes nothing.

Nothing may change before the first click. The small train on the map moves by itself when `#station` changes (`map.js`).

To run your function at every click: `next.addEventListener("click", yourFunction)`. The comments in `script.js` show the steps.

**Example.** The first click shows `Old Market`, the second `College Gate`. The fifth shows `Airport` and the note about the last stop. A sixth changes nothing.
