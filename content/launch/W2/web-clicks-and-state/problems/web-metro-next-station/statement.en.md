The sign inside a metro coach shows the name of the station. The guard has one button, `Next station`, but nothing happens yet when it is pressed. **Write `script.js`** so that each click takes the sign one station further.

The file `data.js` holds the ride: the list `STATIONS` with 6 names, in order. When the page opens, the sign already shows the first one, `Clock Tower`.

**Each click on `#next`**

- `#station` shows the name of the next station in `STATIONS`.
- `#note` stays `Mind the doors` as long as there is another station to come.
- When the sign reaches the last station, `#note` says `Last stop, please get down`, with that same click.

**After the last station** a click changes nothing: the name and the note stay as they are.

Nothing may change before the first click. The small train on the map moves by itself: `map.js` does that when `#station` changes.

To run a function of yours at every click, give it to the button: `next.addEventListener("click", yourFunction)`. The comments in `script.js` show the three steps.

**Example.** The first click shows `Old Market`, the second `College Gate`. The fifth click shows `Airport` and the note about the last stop. A sixth click changes nothing.
