**Stationery counter theek karo taaki patti, shelf aur slip hamesha wahi ek bag dikhayein.** Teeno `use-bag.js` ka hook `useBag` bulate hain, jo chalta hai, par notebook daalo to patti ab bhi `Your bag is empty` kehti hai, slip `To pay: ₹0`. `counter.jsx` se shuru karo. Tum `bag-badge.jsx`, `shelf.jsx`, `pay-slip.jsx` aur `use-bag.js` bhi badal sakte ho. Texts, labels, ids aur classes waise hi rakho.

- Patti kehti hai `Your bag is empty`, `1 thing in the bag` ya `3 things in the bag`.
- Shelf dikhati hai ki har cheez ki kitni bachi hain. `0 left` par uska button dabta nahi.
- Slip me bag ki har cheez ki ek line hai, jaise `Chart paper × 2`, aur sabka daam.
- **Take one out** ek piece wapas shelf par rakhta hai. Aakhri piece nikle to uski line chali jaati hai.
- **Empty the bag** sab wapas rakhta hai: shelf phir bhari hai, slip me koi line nahi aur wo `To pay: ₹0` kehti hai.

**Example.** Do Ruled notebook aur ek Glue stick daalo. Patti `3 things in the bag` kehti hai, Glue stick `0 left` hai, aur slip `To pay: ₹115` kehti hai.
