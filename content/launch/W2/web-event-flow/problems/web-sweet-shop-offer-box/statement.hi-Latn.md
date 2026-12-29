**`script.js` likho** taaki `#offer-box` waise khule aur band ho jaise log umeed karte hain.

**`Today's offer` button** (`#offer-button`) box kholta hai, khula ho to band. Khule box par `hidden` nahi, button par `aria-expanded="true"`. Band par `hidden`, `aria-expanded="false"`.

**Box khula ho tab**

- Bahar kahin click band karta hai.
- Andar click se khula rahe, text aur `Next offer` par bhi.
- `Escape` band kare aur `Today's offer` par focus, focus kahin bhi ho.

Box band ho to `Escape` kuch na badle, focus bhi nahi.

**Do locked files** pehle padho:

- `offer-card.js` box bharta hai. `Next offer` click par box ka sab kuch (button bhi) hata kar agla offer banata hai aur naye `Next offer` par focus deta hai.
- `visits.js` page ke saare clicks `#visits` me ginta hai. Tumhari script ke saath bhi har click gine.

**Example.** `Today's offer`: `Kaju katli`. `Next offer`: `Motichoor laddu`, khula. Dukaan ke naam par click: band, `#visits` `Clicks on this page: 3`.
