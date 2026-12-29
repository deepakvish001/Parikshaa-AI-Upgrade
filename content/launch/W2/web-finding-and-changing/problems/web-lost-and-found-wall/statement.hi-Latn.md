**`script.js` me function `showNotices(list)` likho**, lost and found wall ke liye.

`list` objects ka array, chaar texts: `kind` (`"lost"` ya `"found"`), `item`, `words`, `from`. Har din ki list `data.js` me.

`index.html` ke `<template>` me class `notice` wala khaali `li` hai. Har object ke liye `#wall` me aisa ek `li`, usi order me:

- `kind` se class `lost` ya `found` bhi,
- `.item`, `.words`, `.from` me unhi naamon ke text.

**Har text waisa hi dikhe jaisa type hua.** `<b>`, `<3` ya `&` bhi dikhen; kuch bold ya gayab na ho.

**Har call pichhle notices ki jagah naye lagaye, `#wall` ke ek hi change me.** `page.js` ginta hai; neeche `Changes to the wall: 1` ho.

Khaali list par `#wall` khaali.

`page.js` page khulne par Monday ki list se, aur din dabane par function bulata hai.

**Example.** Monday ke 4 notices. Pehla: `Left on the <b>last</b> seat of the 7:40 bus.`
