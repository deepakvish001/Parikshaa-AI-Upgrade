**Build the ad finder at `/ads`, in `app/ads/page.tsx` and `components/ad-form.tsx`.** The address must hold everything one sees, so that a link can be sent to someone. Today the page shows all ads and the form does nothing. You may add files. Ready for you: `getAds()`, one ad as `AdCard` (an `<li>`), and the layout with **Back** and **Forward**, which act like the browser's own buttons.

| In the address | Meaning |
|---|---|
| `q` | Ads with this text in their title or their `text`. Capitals and small letters are the same; spaces at the ends do not count |
| `ward` | Ads of this ward, by its slug, such as `ghat` |
| `sort` | `newest`, `cheapest` or `dearest`. With equal prices, the newer ad comes first |
| `page` | Six ads a page |

All four work together. `/ads` alone shows all 23 ads, newest first.

**The form** has **Search**, **Ward**, **Sort by** and the button **Show ads**. The button puts the three values into the address and starts at page 1. The fields always show what the address says, also for a link someone opens and after **Back** and **Forward**.

**Above the ads** stands the count: `23 ads`, `1 ad`, or `No ads found` with no list item in `<main>`.

**With more than one page** show `Page 2 of 4` and the links **Previous page** and **Next page**, which keep search, ward and sort. The first page has no **Previous page**, the last no **Next page**. With one page there is no such text and neither link.

**Strange addresses** give a normal page with status 200:

- an unknown `ward` means all wards, an unknown `sort` means `newest`
- a `page` that is not a whole number from 1 up (`0`, `-1`, `abc`) means page 1, and a page past the end means the last page
- if a name is there twice (`?q=fan&q=pump`), the first counts

**Any characters may be typed**: `&`, `+`, `%`, Hindi. They must reach the next page too.

**With and without scripts.** The button and links do not reload the whole site. Without scripts all still works: the server's HTML holds the ads, the form goes to `/ads`, and its fields are named `q`, `ward` and `sort`.

Example: `/ads?q=bicycle&sort=cheapest` shows `4 ads`: Bicycle pump, Two helmets, Bicycle for a child, Ladies bicycle.
