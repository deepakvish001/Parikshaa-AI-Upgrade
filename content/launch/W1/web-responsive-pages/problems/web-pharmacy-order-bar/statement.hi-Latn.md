**`style.css` me order page ka layout likho.** HTML pakka hai: `.order` me list `.items` aur `.bar`, jisme `.total` aur button `.place`.

**880px se kam**

- Bar hamesha screen ke neeche, scroll se pehle bhi, dono side kinaron ko chhoota. Page screen se chhota ho to list ke theek neeche bhi chalega.
- Total left, button right, ek row.
- Page ke ant me aakhri item poora bar ke upar. `Tab` se chalte hue focus wala item kabhi bar ke peeche nahi.
- Bar ki neeche padding `12px` plus `env(safe-area-inset-bottom, 0px)` (gol screens neeche ki patti kho deti hain).

**880px ya zyada**

- Bar list ke right me box: `300px` chauda, `24px` door, upar pehle item ki seedh me, button total ke neeche.
- List scroll ho to box screen ke top se `24px` par ruke.

**Paper par**, `@media print` me: safed par kaala. `.shop-menu` aur saare buttons gayab. Total ek hi baar, list ke neeche, aur `.printed-line` dikhe.

320px se upar sideways scroll nahi.

**Example:** 375px phone par ant tak scroll: `Night delivery` poora dikhta hai, aur `₹522` wala bar neeche.
