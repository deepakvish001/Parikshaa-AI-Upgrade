Nadipur has five new ward offices, and Nadipur Today explains which one is yours. There is a map too, with every house in town. It is heavy, and most readers do not need it.

**Finish the box with the button, in `components/ward-map-box.tsx`.** The map is ready: `WardMap` in `components/ward-map.tsx`. It works only in a browser, and you cannot change it.

- At first there is a button **Show the map** and nothing of the map. The map's code must not be loaded or run yet. (When it runs, it marks the page's `<html>` with `data-map="loaded"`.)
- A press on **Show the map** brings the map. The button then says **Hide the map**.
- **Hide the map** takes the map away, and the button says **Show the map** again. This works any number of times.
- Until the map is there, the text `The map is coming` stands in its place. Nothing below may jump when the map arrives. So give the element with the text the class `map-place`. The style sheet makes it exactly as big as the map.
- The offices share a link, `/?map=open`. The page then passes `openAtFirst` as `true`, and the map comes without a press. The server's answer to that link already holds `The map is coming`, and the server must not run the map's code.

Example: a reader opens `/` and presses the button. `The map is coming` is there at once, and a moment later the map is in the same place.
