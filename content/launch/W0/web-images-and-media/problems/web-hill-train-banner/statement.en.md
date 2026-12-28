On a phone the banner of the Devkoti Hill Train is a thin strip, and the train in it is as small as an ant. The bridge picture has another problem: phones and big screens get the same file. **In `index.html`, let the browser take the right file for each of the two pictures.**

**The banner** (class `banner`) needs another drawing on a phone:

- Put the `<img>` inside a `<picture>`. The `<img>` stays as it is: `banner-wide.svg` and its `alt`.
- Up to and including 600 px of screen width, `banner-tall.svg` is shown. Write the condition in `media` on a `<source>`.

**The bridge** (class `view`) is one drawing in three files. Its `src` stays `bridge-800.svg`.

- `srcset` lists each file with its width:

| File | Width |
|---|---|
| `bridge-400.svg` | `400w` |
| `bridge-800.svg` | `800w` |
| `bridge-1600.svg` | `1600w` |

- `sizes` tells the place it gets: up to `600px` of screen width `100vw`, on all others `50vw`. Write them in this order, with `max-width`.

`style.css` already makes these places. The preview may not draw the extra files; Submit does.

Example: a screen 600 px wide shows the tall banner, one of 601 px the wide one.
