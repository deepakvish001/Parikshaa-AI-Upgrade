## The idea

A route is open or closed. Three things on the page show this: the list, the attribute `aria-expanded` and the words on the button. They must never disagree. So each click asks **one** of them for the state, and then writes **all three**.

## Step by step

**1. Stay inside one card.** Walk over the routes. `document.querySelector` searches the whole page, but `route.querySelector` searches only in that card:

```js
for (const route of routes) {
  const button = route.querySelector(".toggle");
  const stops = route.querySelector(".stops");
```

Every round has its own `button` and `stops`, and the listener made in that round keeps them. So one card cannot touch another.

**2. Ask for the state now.** `stops.hidden` is a real `true` or `false`, not text. If the list is hidden, this click opens it:

```js
const open = stops.hidden;
```

`open` says how the route should be **after** the click.

**3. Write all three from it.**

```js
stops.hidden = !open;
button.setAttribute("aria-expanded", String(open));
button.textContent = open ? "Hide stops" : `Show ${count} stops`;
```

`aria-expanded` is for people who hear the page. Their screen reader says "expanded" or "collapsed" with the button's name. The small arrow in the button follows it too.

**4. Count the stops.** `stops.querySelectorAll("li").length` is right for every card, also when the town adds a stop next year.

## Common mistakes

- **Starting from a guess.** `let open = false` is wrong for route 27, which is open from the start. The first click "opens" it once more, and the person sees nothing happen. Read the state from the page, or set the variable from it.
- **Forgetting `aria-expanded`.** All looks fine, but a blind person hears "collapsed" with the stops open.
- **Searching in the whole page.** With `document.querySelectorAll(".stops")` in the listener, one click opens or closes every route.
- **Writing `Show 6 stops` by hand.** It is right for route 12 only.

## The whole solution

[[code-tabs]]
