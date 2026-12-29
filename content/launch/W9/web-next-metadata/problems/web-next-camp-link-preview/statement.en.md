**Give each camp's page a link preview card and tell search engines it is an event.** A shared link shows only the address today.

**The card**, in `app/camps/[slug]/page.tsx`, for `/camps/nashik`:

| Field | Value |
|---|---|
| `og:title` | `Blood donation in Nashik` |
| `og:description` | the camp's `text` |
| `og:type` | `website` |
| `og:site_name` | `Raktdaan Camp` |
| `og:url` | `https://raktdaan.example/camps/nashik` |
| `og:image` | `https://raktdaan.example/pictures/nashik.svg` |

Phones need full addresses. Give the site's address, `SITE`, once, in `app/layout.tsx`.

**The event** is one `<script type="application/ld+json">` in the page. It holds a JSON object with `@context` `https://schema.org`, `@type` `Event`, `name` as in the title, `startDate`, `endDate`, a `location` (`@type` `Place`, with the hall as its `name`) and an `organizer` (`@type` `Organization`, with the host as its `name`).

Hosts type their names themselves, so a name can contain anything. A name must never become part of the page's HTML. In the data it must still be the same name, with every `<` and `&`.

**Example.** The data of Nashik has the `startDate` `2027-01-10T09:00:00+05:30`.
