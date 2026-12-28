Kamla apne pahaadi gaon me chaar kamre kiraye par deti hai. Har kamra ek chhota card hai, aur neeche ka bada panel chuna hua kamra dikhaye. Abhi sirf uska naam badalta hai. **`script.js` me function `openRoom(card)` poora karo.**

`card` chune hue card ka element hai. Kamre ki jaankari uske un attributes me hai jo `data-` se shuru hote hain: `data-name`, `data-view`, `data-per-night`, `data-beds` aur `data-phone`. Naam wali line tumhare liye likhi hui hai.

Function chalne ke baad panel me ye ho:

- `#picture`: iska `alt` text `data-view` hai. (Picture khud `page.js` pehle hi badal chuka hai.)
- `#price`: `₹900 a night`, number `data-per-night` se
- `#beds`: `Beds left: 2`, number `data-beds` se
- `#call`: ye link `tel:` aur phone par jaata hai, jaise `tel:+910000000011`

**Jab koi bed na bacha ho** (`data-beds="0"`) button `#book` disabled ho aur note `#full` dikhe. **Baaki har kamre me** button chale aur note chhupa rahe, bhare hue kamre ke turant baad bhi.

`page.js` page khulne par pehle card ke saath tumhara function bulata hai, aur phir har baar jab koi card dabata hai.

**Example.** `Lake room`: `₹900 a night`, `Beds left: 2`, button chalta hai. `Apple loft`: `₹650 a night`, `Beds left: 0`, button disabled hai aur note dikhta hai.
