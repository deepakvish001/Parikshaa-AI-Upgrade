**Fill the weather strip, in `components/weather-strip.tsx`**, with a partner's script, Skynote, that bills every run. The script at `/partner/weather` sets `window.skynote`; then `window.skynote.draw(box, ward)` writes a ward's weather into an element.

- The strip is the element with the class `weather`. It says `The weather is coming` until the weather is there. This text is in the server's HTML already.
- Then it shows the weather of the `ward` that it was given, and nothing else.
- The script runs **after the page is usable**. The page must not wait for it.
- The script runs **once** while a reader goes from page to page by the links in the masthead. After a reload it may run again.
- Every strip gets its weather: also on another page, and also when the reader leaves the front page and comes back.
- A page without a strip does not run the script.

The script leaves two marks on `<html>`:

| Mark | Meaning | Right value |
|---|---|---|
| `data-weather-runs` | how often it has run | `1` |
| `data-weather-start` | `before` or `after` the page was usable | `after` |

Example: the strip on the front page has the ward `Ghat` and shows `Ghat: 24°C, light wind from the river`.
