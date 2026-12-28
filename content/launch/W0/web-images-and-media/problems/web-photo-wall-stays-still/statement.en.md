Parents open the annual day page on slow phones. They start to read, a photo arrives, and the text jumps down. The browser does not know how big a photo is until it comes. **In `index.html`, write the real size of each photo on its `<img>`, and say which photos can wait.**

| `id` | `width` | `height` |
|---|---|---|
| `stage` | 1200 | 600 |
| `choir` | 600 | 800 |
| `drama` | 800 | 600 |
| `prizes` | 600 | 600 |
| `crowd` | 1200 | 480 |

Rules:

- `width` and `height` are attributes of the `<img>`. Write plain numbers, without `px`.
- The four photos of the wall (`choir`, `drama`, `prizes`, `crowd`) are low on the page. They also get `loading="lazy"`: the browser then fetches a photo only when the reader comes near it.
- `stage` is seen first, so it must not be lazy.
- Do not add a `style`. `style.css` already makes each photo fit its place, on a phone too, where every photo must keep its shape.

Example: on a phone `stage` is about 300 px wide. With the right numbers the browser keeps a place 150 px high before the photo arrives, and the words below do not move.
