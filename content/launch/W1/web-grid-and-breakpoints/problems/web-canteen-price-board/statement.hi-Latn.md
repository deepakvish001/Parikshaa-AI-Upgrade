Raju ki canteen apne daam counter par phone me, gate par tablet me aur hall me badi screen par dikhati hai. Ek hi page teenon par sahi dikhna chahiye. **`style.css` me board ka layout likho.** HTML pakka hai: ek list `.board` jisme aath `.item` cards hain.

| Screen ki width | Columns |
|---|---|
| 600 px se kam | 1 |
| 600 px se 959 px | 2 |
| 960 px ya zyada | 4 |

- Bilkul `600px` par hi 2 columns ho jaate hain, aur bilkul `960px` par hi 4.
- Do cards ke beech `16px` jagah hai, side me bhi aur neeche bhi. Board ke bahari kinaron par koi extra jagah nahi.
- Saare columns barabar chaude hain, aur milkar board ko bharte hain.
- Ek row ke cards barabar oonche hain, chahe ek ka note lamba ho.
- Board kabhi `1120px` se chauda nahi hota. Usse badi screen par wo beech me khada hota hai.
- Page kabhi sideways scroll nahi karta, 320 px aur usse badi kisi bhi width par.

Page ki apni side padding (`16px`) di hui hai; use rehne do.
