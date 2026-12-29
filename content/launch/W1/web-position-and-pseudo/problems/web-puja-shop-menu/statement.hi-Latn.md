**`style.css` me menu poora karo.** Wahan koi bhi rule badal sakte ho. HTML aur `menu.js` pakke: script `.menu-button` par `aria-expanded` ko `true` ya `false` karti hai, aur Escape band karta hai. Abhi menu par `z-index: 9999` hai, phir bhi wo products ke peeche khulta hai.

**Khula aur band**

- `aria-expanded="false"`: `.menu` na dikhe, Tab button se seedha "Basket (2)" par.
- `aria-expanded="true"`: `.menu` dikhe, Tab button se uske pehle link par.

**Jagah, har screen par**

- `.menu` `260px` chauda, button se `8px` neeche, left kinare ek seedh me.
- Khulne se kuch aur na hile.

**Kaun upar**, upar se neeche:

1. `.notice`, screen ke neeche ki patti
2. khula `.menu`
3. cards, har ek ka `.badge` apni `.picture` par

Koi badge menu ya notice ke upar na dikhe.

**Cards ka look wahi:** `.festive` tirchha, aur `.sold-out` ki picture ki opacity `0.55`.

Example: 320 px phone par khula menu pehle card ke upar. Paanchon links dab sakein, aur "Bestseller" badge "Lakshmi puja" ko na dhake.
