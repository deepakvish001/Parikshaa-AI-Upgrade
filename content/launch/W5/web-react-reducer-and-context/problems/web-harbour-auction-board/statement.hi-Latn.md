Harbour par machhli lot ke hisaab se bikti hai. Page har bid le leta hai, aur ek click par saare parts phir draw hote hain. **`auction.tsx` badlo** taaki auction sahi chale aur sirf zaroori parts draw hon. Teeno exported naam wahi rakho; baaki files fixed hain.

**Rules.** Bid tabhi gini jaati hai jab

- lot khula ho,
- wo kam se kam `start` price ho, baad me sabse oonchi bid plus `step`,
- buyer wahi na ho jo pehle se aage hai.

Band lot waisa hi rehta hai. Baaki bids kuch nahi badalti.

**Draws.** Draw bench par **Mark** dabao, ek kaam karo, aur wo batata hai ki tab se kaun kitni baar draw hua.

- Bid ya lot band karna: **Controls** `0 times`. Wo sirf bhejte hain, lots nahi dikhate.
- **Ring the bell** aas-paas ka page draw karta hai: **Board**, **Total** aur **Controls** `0 times`.
- Jo bid nahi gini jaati, ya band lot ko band karna: teeno `0 times`.

Type error ke saath Submit pass nahi hota.

**Example.** Meena Pomfret ke liye `3000` ki bid deti hain: board kehta hai `₹3,000` aur `Meena leads, next from ₹3,100`. Salim ki `3050` kuch nahi badalti, unki `3100` aage ho jaati hai. **Close the lot** ke baad likha hai `Sold to Salim`, aur aaj ki bikri `₹3,100`.
