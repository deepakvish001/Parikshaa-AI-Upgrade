**`script.js` me function `openRoom(card)` poora karo** taaki bada panel chuna hua kamra dikhaye. Abhi sirf naam badalta hai.

`card` chune card ka element hai. Jaankari `data-name`, `data-view`, `data-per-night`, `data-beds`, `data-phone` me. Naam wali line likhi hui hai.

Call ke baad:

- `#picture` ka `alt` = `data-view`. (Picture `page.js` badal chuka hai.)
- `#price`: `₹900 a night`, number `data-per-night` se
- `#beds`: `Beds left: 2`, number `data-beds` se
- `#call`: link `tel:` aur phone par, jaise `tel:+910000000011`

**Bed na bache** (`data-beds="0"`) to `#book` button disabled aur `#full` note dikhe. **Baaki har kamre me** button chale aur note chhupa rahe, bhare kamre ke turant baad bhi.

`page.js` page khulne par pehle card se, aur har card press par function bulata hai.

**Example.** `Lake room`: `₹900 a night`, `Beds left: 2`, button chalta hai. `Apple loft`: `₹650 a night`, `Beds left: 0`, button disabled, note dikhta hai.
