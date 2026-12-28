Rajnagar bus stand par log kuch khone ya milne par notice type karte hain. Har din ke notices `data.js` me hain, par deewar khaali hai. **`script.js` me function `showNotices(list)` likho**.

`list` objects ka array hai, har ek me chaar text hain: `kind` (`"lost"` ya `"found"`), `item`, `words` aur `from`.

`index.html` me ek `<template>` hai, HTML ka aisa tukda jo browser dikhata nahi. Usme class `notice` wala ek khaali `li` hai. `list` ke har object ke liye `#wall` ko aisa ek `li` mile, usi kram me:

- us par `kind` se class `lost` ya `found` bhi ho,
- uske elements `.item`, `.words` aur `.from` unhi naamon wale text dikhayein.

**Har text theek waisa dikhe jaisa type hua tha.** Koi `<b>`, `<3` ya `&` type kar sakta hai. Yahi characters dikhein, na kuch bold ho na gayab.

**Har call pichhle call ke notices ki jagah naye lagata hai, `#wall` ke ek hi badlaav me.** `page.js` ginta hai, aur deewar ke neeche `Changes to the wall: 1` likha hona chahiye.

Khaali list par `#wall` khaali rahe. Tab deewar apni ek line khud likhti hai.

`page.js` page khulne par Monday ki list ke saath tumhara function bulata hai, aur jab koi din dabata hai.

**Example.** Monday ke 4 notices hain. Pehla kehta hai `Left on the <b>last</b> seat of the 7:40 bus.`
