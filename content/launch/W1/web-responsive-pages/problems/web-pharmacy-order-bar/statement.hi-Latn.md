Raat Din Medical aadhi raat ko dawai bhejta hai. Neend me kisi ko total ya button dhoondhna na pade. **`style.css` me order page ka layout likho.** HTML pakka hai: `.order` me list `.items` hai aur `.bar`, jisme `.total` aur button `.place` hain.

**880px se kam width**

- Bar hamesha screen ke neeche rehta hai, scroll karne se pehle bhi, aur dono side ke kinare chhoota hai. Page screen se chhota ho to wo list ke theek neeche bhi ho sakta hai.
- Total baayein, button daayein, ek row me.
- Page ke ant me poora aakhri item bar ke upar hota hai. `Tab` key se page par chalte hue focus wala item kabhi bar ke peeche nahi hota.
- Gol kono wali screen neeche ki ek patti kho deti hai. Bar ki neeche wali padding `12px` plus `env(safe-area-inset-bottom, 0px)` hai.

**880px ya usse zyada width**

- Bar list ke daayein ek box hai: `300px` chauda, list se `24px` door, uska upar ka kinara pehle item ki seedh me, button total ke neeche.
- List scroll ho tab box screen ke upar se `24px` par ruka rehta hai.

**Paper par**, `@media print` ke andar: safed par kaala text. `.shop-menu` aur saare buttons nahi hain. Total ek hi baar, list ke neeche hai, aur `.printed-line` dikhti hai.

Page kabhi sideways scroll nahi karta, 320px se upar kisi bhi width par.

**Example:** 375px ke phone par ant tak scroll karo: `Night delivery` poora dikhta hai, aur `₹522` wala bar uske neeche hai.
