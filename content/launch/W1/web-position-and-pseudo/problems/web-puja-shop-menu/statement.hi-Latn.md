Nashik ke ek puja store ki top bar me ek menu hai. Kisi ne use `z-index: 9999` diya, phir bhi wo products ke peeche khulta hai. **`style.css` me menu poora karo.** Wahan koi bhi rule badal sakte ho. HTML aur `menu.js` pakke hain: script `.menu-button` par `aria-expanded` ko `true` ya `false` karti hai, aur Escape menu band karta hai.

**Khula aur band**

- `aria-expanded="false"`: `.menu` nahi dikhta, aur Tab button se seedhe "Basket (2)" par jaata hai.
- `aria-expanded="true"`: `.menu` dikhta hai, aur Tab button se uske pehle link par jaata hai.

**Uski jagah, har screen par**

- `.menu` `260px` chauda hai. Wo button se `8px` neeche shuru hota hai, aur dono ke left kinare ek seedh me hain.
- Uske khulne se page par aur kuch nahi hilta.

**Kaun kiske upar hai**, sabse upar se neeche:

1. `.notice`, screen ke neeche wali patti
2. khula hua `.menu`
3. cards, har ek ka `.badge` apni hi `.picture` ke upar

Koi badge menu ya notice ke upar nahi dikhna chahiye.

**Cards waise hi dikhte rahein:** `.festive` tirchha rahe, aur `.sold-out` ki picture ki opacity `0.55` rahe.

Example: 320 px chaude phone par khula menu pehle card ke upar hai. Paanchon links dab sakte hain, aur "Bestseller" badge "Lakshmi puja" ko nahi dhakta.
