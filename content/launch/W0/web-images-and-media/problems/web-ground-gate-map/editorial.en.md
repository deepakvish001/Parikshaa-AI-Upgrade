## The idea

An `<img>` has an `alt`. An `<svg>` written in the page has none, so a screen reader is left with loose shapes and letters. For each drawing ask one question: **does it say something that the words around it do not?** If yes, it needs a name. If no, it should be silent.

## Step by step

**1. A drawing that says something.** `role="img"` tells the reader to treat all the shapes as one picture. The name then tells what the picture says:

```html
<svg class="map" role="img" aria-labelledby="day-title" viewBox="0 0 480 380">
  <title id="day-title">Day match: Gates A and C are open</title>
  ...
</svg>
```

`aria-label="Day match: Gates A and C are open"` on the `<svg>` does the same job in one line. A small difference: in most browsers a `<title>` also shows as a tooltip under the mouse.

**2. Two maps, two ids.** `aria-labelledby` looks for an element with that `id` in the whole page, not only inside its own `<svg>`. If both titles have the id `map-title`, both maps find the first one. The night map then sends people to the day gates. So the ids differ: `day-title` and `night-title`.

**3. A drawing that only decorates.** The arrow stands beside "Way from the station". `aria-hidden="true"` takes it away from the screen reader and leaves it on the screen.

**4. A drawing that is all there is.** The phone stands alone in its link, so the link would have no name. Put the name on the link, and hide the drawing:

```html
<a class="call" href="tel:0002468" aria-label="Call the ticket office"><svg aria-hidden="true" ...></svg></a>
```

The name tells what the link does, not what the picture looks like.

## Common mistakes

- **Copy, paste, same id.** The page looks right and nothing turns red, so nobody notices.
- **A name but no role.** Some readers then skip the name, or go through the shapes one by one.
- **Only deleting the arrow's title.** The drawing is still there, and some readers stop at it and say "image" or "group".
- **`aria-hidden` on the map.** Then the open gates are a secret again.

## The whole solution

[[code-tabs]]
