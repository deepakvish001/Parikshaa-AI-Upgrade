**Finish the timings page and make a new page** on a fair's Next.js site, to show when it is open and what is in the silk hall.

In Next.js, **folders make addresses**: a folder inside `app` is a part of the address, and its `page.tsx` is the page there. So `app/timings/page.tsx` is `/timings`. The file gives its component away with `export default`.

**1. Finish `app/timings/page.tsx`.** Keep the main heading `Timings`. In place of the sentence, show a list with these three `<li>`:

- `Friday: 11 am to 8 pm`
- `Saturday: 10 am to 9 pm`
- `Sunday: 10 am to 6 pm`

**2. Make a new page at `/halls/silk`.** There is no file for it yet, so make one in the right place. It has:

- the main heading `Silk hall`
- a paragraph: `Banarasi, Kanchipuram and Chanderi sarees at 14 stalls.`

The menu at the top links to both pages already. `/halls` alone is not a page: it must stay "not found".

**Example.** Someone who types `/halls/silk` sees the menu, the heading `Silk hall` and the paragraph under it.

`app/globals.css` has a class `list` that makes a list look good. You may use it.
