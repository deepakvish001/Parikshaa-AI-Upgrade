## The card

Chat apps do not run a page. They read its HTML and look for `og:` tags. `openGraph` in the metadata makes them. A path such as `/camps/nashik` would mean nothing on another machine, so `metadataBase` in the root layout puts the site in front of every path. Without it Next.js falls back to an address of its own, `http://localhost:3000` here.

Metadata is laid over field by field, and `openGraph` is **one** field. A page that has its own takes nothing from the layout's: a `siteName` that stands only there is gone.

## Data for search

JSON-LD tells a machine in fixed words what a person sees on the page. It is only text in a script tag that the browser does not run. React would escape the quotes in it, so it goes in by `dangerouslySetInnerHTML`. The name of that prop is a warning, and here is the reason:

`JSON.stringify` makes sound JSON, not sound HTML. The browser ends a script at the first `</script>`, even between quotes. One host has just that in the name, and the rest of the name lands on the page as HTML. It could be a script as well.

Entities such as `&lt;` are no help: inside a script nobody reads them as `<`. JSON has a way of its own: `\u003c` is `<` to every reader of JSON, and nothing at all to the reader of HTML.

[[code-tabs]]

## In real life

Most chat apps show only `.png` and `.jpg`, about 1200 by 630. Next.js can draw such a picture from code, in a file `opengraph-image.tsx`.
