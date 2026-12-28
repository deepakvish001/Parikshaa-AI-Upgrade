Nadipur has five new ward offices, and Nadipur Today explains which one is yours. There is a map too. It is heavy, and most readers do not need it.

**Finish the box with the button, in `components/ward-map-box.tsx`.** The map is ready: `WardMap` in `components/ward-map.tsx`. It works only in a browser.

- At first there is a button **Show the map** and nothing of the map. The map's code is not loaded or run yet. (When it runs, it marks the page's `<html>` with `data-map="loaded"`.)
- A press on **Show the map** brings the map. The button then says **Hide the map**.
- **Hide the map** takes the map away, and the button says **Show the map** again, any number of times.
- Until the map is there, the text `The map is coming` stands in its place. Give its element the class `map-place`: that makes it as big as the map, so nothing below jumps when the map arrives.
- The offices share a link, `/?map=open`. The page then passes `openAtFirst` as `true`, and the map comes without a press. The server's answer to that link already holds `The map is coming`, and the server must not run the map's code.

Example: after a press on `/`, `The map is coming` is there at once, and a moment later the map is in the same place.
