**`script.js` me function `declareHoliday()` likho** taaki poori class table rain holiday dikhaye.

Har class ek row hai, class `status` wale element me `On time`.

`declareHoliday()` bulane par:

- class `status` wale **har** element me `Holiday`,
- line `#off` me classes ki ginti: `Classes off: 6`.

Time aur naam wahi.

Classes hamesha 6 nahi. Doosra din chunne par `page.js` rows badalta aur `#off` khaali karta hai. Function bulate waqt jo rows hain unke liye sahi ho:

- ek class: `Classes off: 1`,
- koi nahi: `Classes off: 0`, error bhi nahi.

`page.js` `Declare a rain holiday` par function bulata hai.

**Example.** `Monday` me 6 classes. Press ke baad sab 6 `Holiday`, `#off` `Classes off: 6`.
