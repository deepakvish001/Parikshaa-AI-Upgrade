People send each other links to the cloths of the handloom fair, such as `/cloths?fibre=cotton`. But the page always shows all seven cloths. The links on it are right, only the page takes no notice of them.

What stands behind the `?` reaches a page as `searchParams`. You await it, just like `params`.

**Finish `app/cloths/page.tsx`.**

- `/cloths?fibre=silk` shows only the cloths whose `fibre` is exactly `silk`. A cloth of `tussar-silk` is not among them.
- An address may name **several** fibres: `/cloths?fibre=silk&fibre=wool` shows both kinds. The order stays that of `getCloths()`.
- Without a fibre, or with an empty one (`/cloths?fibre=`), all cloths are there.
- When no cloth fits, the page says `No cloth found` and has no list item.
- In the menu "Fibres", the link of every chosen fibre has `aria-current="true"`. The link `All` has it when no fibre is chosen. The other links have no `aria-current`.
- The right cloths are already in the HTML that the server sends.

**Example.** `/cloths?fibre=silk&fibre=wool` shows Bomkai saree, Bhujodi shawl and Kanjeevaram saree. `Silk` and `Wool` are marked. `/cloths?fibre=jute` says `No cloth found`.

The styles are ready: a link with `aria-current` turns blue.
