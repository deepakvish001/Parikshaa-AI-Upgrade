Someone printed a wrong address on the leaflets of the handloom fair. Hundreds of people now open pages that do not exist, and they see only a dry "404" with no way on.

In Next.js, a file `not-found.tsx` directly in the folder `app` is what people see at **every address that has no page**. It exports a component, just as a page does, and the layout stands around it. The server still answers with status 404, "not found", so that search engines do not list the address.

**Make `app/not-found.tsx`.** It shows, in a `<main>`:

- the main heading `No stall at this address`
- the sentence `Please check the address, or start again from the gate.`
- the picture `public/empty-loom.svg` in an `<img>`, with the alt text `An empty loom`
- a link `Back to the fair` to `/`

The picture is ready. The folder `public` holds files that the browser may ask for, and its own name is **not part of the address**: `public/empty-loom.svg` lies at `/empty-loom.svg`.

**Example.** `/stall-99` and `/halls/silk/stall/99` both show the menu, the picture, the heading, the sentence and the link. Pages that exist stay as they are: `/halls/silk` answers with status 200.

`app/globals.css` has a class `lost` for the `<main>`. You may use it.
