Kaveri Cricket Ground opens other gates for the day match than for the night match. Two maps show this, drawn as `<svg>` right in the HTML. A visitor with a screen reader hears "Map" for both, then "Arrow icon", and one link with no name. **In `index.html`, give the drawings the right names, and silence the ones that only decorate.**

- Each of the two maps (class `map`) gets `role="img"` and its own name:
  - first map: `Day match: Gates A and C are open`
  - second map: `Night match: Gates B and D are open`
- Give the name with `aria-label`, or with a `<title>` whose `id` is named in `aria-labelledby`. A `<title>` alone is not enough here.
- Each arrow (class `arrow`) stands beside words that already say it all. Keep it on the page, but give the `<svg>` `aria-hidden="true"`.
- The red link (class `call`) holds only a drawing of a phone. The link's name must be `Call the ticket office`.
- No `id` stands twice on the page.
- Do not change the drawings, the words you see or the links.

Example: a visitor now hears "Night match: Gates B and D are open, image", and then "Way from the station, link", with no "Arrow icon" in it.
