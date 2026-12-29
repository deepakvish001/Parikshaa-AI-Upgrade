**`script.js` likho** taaki buttons har complaint me chalein, baad me aane wali me bhi.

Locked `board.js` `#board` me rows banata hai, form nayi complaint sabse upar lagata hai. Row `<li>`: text, button `.me-too` (`.count` me number), button `.solved`.

**`Me too`**

- Click 1 jodta hai aur `aria-pressed="true"`.
- Doosra click 1 wapas aur `aria-pressed="false"`. Har row ka apna hisaab.

**`Solved`**

- Row wahin rahe, class `done`. Dono buttons `disabled`. Number wahi.

Button ke icon, shabd ya number par click chale. Text ya buttons ke paas click se kuch na badle, error bhi nahi.

**`#open` line** bina `done` rows ginti hai: `3 complaints open`, `1 complaint open`, ya `No open complaints`. Shuru me aur har badlaav ke baad sahi. `board.js` nayi complaint ke baad `showOpen` bulata hai, to naam wahi rakho.

**Example.** `Monday dal is mostly water` par 12. `Me too`: 13. `Tea has no ginger` lagao: 0 ke saath upar, line `4 complaints open`.
