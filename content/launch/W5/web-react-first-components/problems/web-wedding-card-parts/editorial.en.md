## The idea

A page is built from small components, and each may live in a file of its own. `export` hands a component out, `import` brings it in. After that it is used like a tag, and a component made of others is still one component: `main.jsx` only knows `Card`.

## Step by step

**1. Write the part.** It is a function that returns JSX, with `export` in front:

```jsx
export default function Blessing() {
  return <p className="blessing">With the blessings of Dadi and Nani</p>;
}
```

A file can have only one `default`. It suits a file with one main thing in it.

**2. Import all four.** Look at each file for the word `default`. Where it stands, no braces; where it does not, braces:

```jsx
import Couple from "./couple";
import { DateLine, Venue } from "./details";
```

**3. Put them in order.** Inside `invite` write one tag for each part. The order of the tags is the order on the card.

## Common mistakes

- **Braces around a default export.** `import { Couple } from "./couple"` asks for something called `Couple` by name, and `couple.jsx` has only its default. The file builds, but the browser stops while loading it and the page has no card at all. If a page is blank, compare the imports with the exports first.
- **No braces around `DateLine`.** The same thing the other way round: `details.jsx` has no default.
- **Parts in the wrong order, or one used twice.** Nothing warns you. A look at the card does.
- **Typing the hall's name into the card.** It looks right for the wedding. After `Reception` the date changes and the guests go to the wrong hall.

## The whole solution

[[code-tabs]]
