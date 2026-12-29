**In `index.html`, give the `<svg>` drawings the right names, and silence those that only decorate.**

- Each of the two maps (class `map`) gets `role="img"` and its own name:
  - first map: `Day match: Gates A and C are open`
  - second map: `Night match: Gates B and D are open`
- Give the name with `aria-label`, or with a `<title>` whose `id` is named in `aria-labelledby`. A `<title>` alone is not enough here.
- Each arrow (class `arrow`) stands beside words that already say it all. Keep it on the page, but give the `<svg>` `aria-hidden="true"`.
- The red link (class `call`) holds only a drawing of a phone. The link's name must be `Call the ticket office`.
- No `id` stands twice on the page.
- Do not change the drawings, the visible words or the links.

Example: a screen reader now says "Night match: Gates B and D are open, image", and then "Way from the station, link", with no "Arrow icon" in it.
