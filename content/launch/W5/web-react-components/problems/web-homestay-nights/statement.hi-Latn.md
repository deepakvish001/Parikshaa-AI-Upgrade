Pahaad ke ek homestay ke calendar me abhi koi din chuna nahi jaata. **`stay-picker.tsx` likho.** `homestay.ts` me booked raatein hain, `dates.ts` me helpers. Roles, naam aur ids wahi rakho.

**Stay raaton se banta hai**, departure wale din ki raat ke bina: guest us din jaa sakta hai jiski raat booked hai.

**Chunna**, click, `Enter` ya `Space` se

- Pehle arrival: `today` ya uske baad, aur uski raat booked na ho.
- Phir baad ka din departure hai, agar stay ki koi raat booked nahi hai. Wahi din ya pehle ka din naya arrival hai.
- Poore stay ke baad phir se arrival.

Jo din abhi chuna nahi ja sakta uspar `aria-disabled="true"` hai; use chunne se kuch nahi badalta.

**Current din**, shuru me `today`, par `tabindex="0"` hai, baaki sab par `-1`. Grid uska mahina dikhata hai. Click kisi bhi din ko current karta hai, focus ke saath.

| Din par key | current din aur focus hilati hai |
|---|---|
| arrows | ek din ya ek week, kisi bhi din tak |
| `Home`, `End` | us week ka Monday ya Sunday |

Din par `Escape` bina departure wala arrival wapas leta hai.

`Previous month` aur `Next month` focus apne paas rakhte hain aur 1 tareekh ko current karte hain.

**Nishaan.** `data-stay` hai `arrival`, `departure`, ya unke beech ke dino par `between`. Departure chunne se pehle current din par `departure` ka nishaan hai agar wo departure ban sakta hai; warna sirf arrival par nishaan hai. `aria-selected` sirf chune hue dino par `"true"` hai, warna `"false"`.

Type error ke saath Submit pass nahi hota.

**Example.** `#stay` kehta hai `Choose the day you arrive`, 12 April ke baad `From 12 April: choose the day you leave`, 15 April ke baad `12 to 15 April: 3 nights, ₹4,500`. Ek ho to `1 night`.
