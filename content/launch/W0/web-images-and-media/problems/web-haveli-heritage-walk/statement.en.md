On the page of Ratangarh Kasba's heritage walk, nothing in the HTML says which story belongs to which picture. A screen reader also reads every story twice, because each `alt` is a copy of it. **In `index.html`, bind each picture to its story with a `<figure>` and a `<figcaption>`, and write new `alt` texts.**

- There is one `<figure>` for each of the three stops. The story, word for word as it is now, goes directly inside it as a `<figcaption>`. Remove the old `<p>` and `<b>`.
- The two haveli pictures share one `<figure>` and one story.
- The caption tells what you cannot see: the year and the people. The `alt` tells what is seen. No year and no name of a builder in an `alt`.
- The picture with the class `ornament` is decoration. It stays outside a figure, with its empty `alt`.

Write each `alt` as a short phrase that holds these words:

| Picture | Words in the `alt` |
|---|---|
| `gate` | `gate`, `arch` |
| `stepwell` | `steps`, `water` |
| `haveli-then` | `broken` |
| `haveli-now` | `painted` |

Example: a picture of a clock tower could have the `alt` "Tall white tower with a clock on each side", and the caption "A gift of the railway workers, 1911."
