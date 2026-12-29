**In `index.html`, write the real size of each photo on its `<img>`, and mark the photos that can wait.** Now the text jumps down when a photo arrives, because the browser does not know its size.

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
- Do not add a `style`. `style.css` already makes each photo fit its place, on a phone too, where every photo keeps its shape.

Example: on a phone `stage` is about 300 px wide. With the right numbers the browser keeps a place 150 px high before the photo arrives.
