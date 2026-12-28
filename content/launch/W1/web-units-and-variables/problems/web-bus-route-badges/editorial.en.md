## The idea

Number, line and link do not need to know which route they belong to. They only ask: **what is `--route` here?** The answer comes from the nearest element around them that has set it.

## Step by step

**1. A value with a name.** A property that begins with two dashes is our own. The browser does nothing with it, it only keeps the value and passes it down to everything inside:

```css
:root { --route: #3d4a5c; }
```

`:root` is the `<html>` element, so the whole page has this colour to begin with. The school special needs nothing more.

**2. The parts read it.** `var(--route)` means "the value that holds here":

```css
.number { background-color: var(--route); }
.stripe { background-color: var(--route); }
.link { color: var(--route); }
```

These three rules never mention a route. A new route will not touch them.

**3. One part of the page says something else.** A class sets the same name again, and everything inside gets the new value:

```css
.route-12 { --route: #0b6b4f; }
.route-7 { --route: #b3261e; }
```

**4. A route inside a route.** The connection stands in route 12 and has the class `.route-7`. It sets `--route` for itself, and its number and link are closer to it than to the section. The link below the connection is outside it, so it stays green. The nearest one wins; the order of the rules does not matter.

**5. Why the button works.** The script changes one value on the elements of route 7. It knows nothing about numbers, lines or links, and still all of them follow.

## Common mistakes

- **A rule for every part of every route.** The same three colours then stand in nine places, and a new paint must reach them all. And for the 12 inside route 7, both `.route-7 .number` and `.route-12 .number` match with equal strength, so the later rule wins, not the nearer route.
- **`.route.route-7` as the selector.** Only the large sections match it. The connection keeps the colour around it.
- **`--link: var(--route)` on `:root`.** It is worked out right there, with the colour of the page, and the finished colour is passed down. Read `var(--route)` where the colour is used.
- **No value for the page.** Then the school special has no `--route`: its background becomes transparent, and the white number disappears on the white card.

## The whole solution

[[code-tabs]]
