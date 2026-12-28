Hostel ke mess board par din bhar nayi shikayatein lagti hain. **`script.js` likho** taaki buttons har shikayat me chalein, baad me aane wali me bhi.

Locked `board.js` `#board` me rows banata hai, aur uska form har nayi shikayat ko sabse upar lagata hai. Ek row yaani ek `<li>`, jisme text hai, button `.me-too` hai jiske `.count` me number hai, aur button `.solved` hai.

**`Me too`**

- Click number me 1 jodta hai aur button par `aria-pressed="true"` lagata hai.
- Doosra click wo 1 wapas leta hai aur `aria-pressed="false"` lagata hai. Har row apna hisaab alag rakhti hai.

**`Solved`**

- Row apni jagah rehti hai aur use class `done` milti hai. Uske dono buttons `disabled` ho jaate hain. Number wahi rehta hai.

Button ke icon, shabd ya number, kisi par bhi click chalta hai. Text par ya buttons ke paas click se kuch nahi badalta aur koi error nahi aata.

**Line `#open`** bina `done` wali rows ginti hai: `3 complaints open`, `1 complaint open`, ya `No open complaints`. Page khulne par aur har badlaav ke baad wo sahi hoti hai. `board.js` har nayi shikayat ke baad aapka `showOpen` bulata hai, isliye wahi naam rakho.

**Example.** `Monday dal is mostly water` par 12 hai. `Me too` par click karo: 13. `Tea has no ginger` lagao: wo 0 ke saath sabse upar aati hai, aur line kehti hai `4 complaints open`.
