Gopal Mithai Ghar apne offers ek chhote box me dikhata hai. **`script.js` likho** taaki `#offer-box` waise khule aur band ho jaise log umeed karte hain.

**Button `Today's offer`** (`#offer-button`) box ko kholta hai, aur khula ho to band karta hai. Khule box par `hidden` nahi hota, aur button par `aria-expanded="true"` hota hai. Band box par `hidden` hota hai, aur button par `aria-expanded="false"`.

**Jab tak box khula hai**

- Box ke bahar kahin bhi click use band kar deta hai.
- Andar click se wo khula rehta hai, text par bhi aur button `Next offer` par bhi.
- `Escape` key use band karti hai aur focus `Today's offer` par rakhti hai, focus pehle kahin bhi ho.

Jab box band hai, `Escape` se kuch nahi badalta, focus bhi nahi.

**Do locked files** bhi page par hain. Pehle unhe padho:

- `offer-card.js` box ko bharti hai. `Next offer` par click hote hi wo box ka sab kuch hata deti hai, us button ko bhi, agla offer banati hai, aur focus naye `Next offer` par rakhti hai.
- `visits.js` page ke saare clicks line `#visits` me ginti hai. Aapki script ke saath bhi use har click ginna chahiye.

**Example.** `Today's offer` par click karo: box kehta hai `Kaju katli`. `Next offer` par click karo: wo kehta hai `Motichoor laddu` aur khula hi hai. Dukaan ke naam par click karo: box band hai, aur `#visits` kehta hai `Clicks on this page: 3`.
