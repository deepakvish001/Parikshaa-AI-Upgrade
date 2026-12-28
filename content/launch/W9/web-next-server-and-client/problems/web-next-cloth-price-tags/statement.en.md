Asha tidied up the price page of the handloom fair. The function that writes a price now lies in `lib/price.ts`, and the page hands it to the list as `label`. Since then visitors get an error page: the server answers `500`. Its log says:

`Functions cannot be passed directly to Client Components`

The page runs on the server. The list has `"use client"`, because its two choices need a click. What the page hands to the list must travel to the browser with the HTML.

**Make the page work again.** You may change `app/page.tsx` and `components/price-tags.tsx`; the files in `lib` are fine as they are.

- The page answers `200`, and at first shows the price of a metre: `₹480 a metre`.
- `Per saree` shows the price of a saree of 5.5 metres: `₹2,640 a saree`. Prices are whole rupees, and half a rupee goes up. `Per metre` goes back.
- The cloths that `getOffers()` names keep their mark `On offer`, the others have none.
- Each cloth stays one `<li>` with its name, price and mark.

`lib/cloths.ts` works on the server only: the site does not build if a file for the browser takes `getCloths` or `getOffers` from it.

**Example.** After a click on `Per saree`, Karvati tussar at `₹2,150 a metre` shows `₹11,825 a saree`.

The classes in the two files are ready to use.
