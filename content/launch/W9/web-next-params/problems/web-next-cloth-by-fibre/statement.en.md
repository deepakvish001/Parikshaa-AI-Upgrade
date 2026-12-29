**Finish `app/cloths/page.tsx` so that links like `/cloths?fibre=cotton` filter the list of cloths.** Today the page always shows all seven. What stands after the `?` reaches a page as `searchParams`; you await it, like `params`.

- `/cloths?fibre=silk` shows only cloths whose `fibre` is exactly `silk`. A cloth of `tussar-silk` is not among them.
- An address may name **several** fibres: `/cloths?fibre=silk&fibre=wool` shows both kinds. The order stays that of `getCloths()`.
- Without a fibre, or with an empty one (`/cloths?fibre=`), all cloths are there.
- When no cloth fits, the page says `No cloth found` and has no list item.
- In the menu "Fibres", each chosen fibre's link has `aria-current="true"`. The link `All` has it when no fibre is chosen. Other links have no `aria-current`.
- The right cloths are already in the HTML the server sends.

**Example.** `/cloths?fibre=silk&fibre=wool` shows Bomkai saree, Bhujodi shawl and Kanjeevaram saree; `Silk` and `Wool` are marked. `/cloths?fibre=jute` says `No cloth found`.

The styles are ready: a link with `aria-current` turns blue.
