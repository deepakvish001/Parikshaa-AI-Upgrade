Somebody sends the camp's link to the family group. A good link shows a card there: a picture, a title, a line of text. Ours shows only the address. Give each camp's page its card, and tell search that it is an event.

**The card**, in `app/camps/[slug]/page.tsx`, for `/camps/nashik`:

| Field | Value |
|---|---|
| `og:title` | `Blood donation in Nashik` |
| `og:description` | the camp's `text` |
| `og:type` | `website` |
| `og:site_name` | `Raktdaan Camp` |
| `og:url` | `https://raktdaan.example/camps/nashik` |
| `og:image` | `https://raktdaan.example/pictures/nashik.svg` |

Phones need whole addresses. Give the site's address, `SITE`, once, in `app/layout.tsx`.

**The event** is one `<script type="application/ld+json">` in the page. It holds a JSON object with `@context` `https://schema.org`, `@type` `Event`, `name` as in the title, `startDate`, `endDate`, a `location` (`@type` `Place`, with the hall as its `name`) and an `organizer` (`@type` `Organization`, with the host as its `name`).

The hosts type their names themselves, and anything can be in them. A name must never become part of the page's HTML. In the data it still has to be the same name, with every `<` and `&`.

**Example.** The data of Nashik has the `startDate` `2027-01-10T09:00:00+05:30`.
