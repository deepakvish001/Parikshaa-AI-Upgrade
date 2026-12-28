Readers of Nadipur Today send each other links to small ads: "look, bicycles in Ghat, cheapest first". So the address has to hold everything that one sees.

**Build the finder at `/ads`, in `app/ads/page.tsx` and `components/ad-form.tsx`.** Today it shows all ads, and the form does nothing. You may add files. The rest is ready: `getAds()`, one ad as `AdCard` (an `<li>`), and the layout with **Back** and **Forward**, which do what a browser's own buttons do.

| In the address | Meaning |
|---|---|
| `q` | Ads with this text in their title or their `text`. Capital and small letters are the same, spaces at the ends do not count |
| `ward` | Ads of this ward, by its slug, such as `ghat` |
| `sort` | `newest`, `cheapest` or `dearest`. Of two ads with the same price, the newer stands first |
| `page` | Six ads a page |

All four work together. `/ads` alone shows all 23 ads, the newest first.

**The form** has **Search**, **Ward**, **Sort by** and the button **Show ads**. The button puts the three values into the address and begins on page 1. The three fields always show what the address says: also in a link that somebody opens, and after **Back** and **Forward**.

**Above the ads** stands how many were found: `23 ads`, `1 ad`, or `No ads found` with no list item in `<main>`.

**With more than one page** there is `Page 2 of 4`, with the links **Previous page** and **Next page**. They keep search, ward and sort. The first page has no **Previous page**, the last no **Next page**. When one page is enough, there is no such text and neither link.

**Strange addresses** get a normal page with status 200:

- an unknown `ward` means all wards, an unknown `sort` means `newest`
- a `page` that is not a whole number from 1 up (`0`, `-1`, `abc`) means page 1, a page past the end means the last page
- if a name is there twice (`?q=fan&q=pump`), the first counts

**Any letters may be typed**: `&`, `+`, `%`, Hindi. They must reach the next page too.

**With and without scripts.** The button and the links do not load the whole site again. But if scripts do not run, all still works: the server's HTML holds the ads, the form goes to `/ads`, and its fields have the names `q`, `ward` and `sort`.

Example: `/ads?q=bicycle&sort=cheapest` shows `4 ads`: Bicycle pump, Two helmets, Bicycle for a child, Ladies bicycle.
