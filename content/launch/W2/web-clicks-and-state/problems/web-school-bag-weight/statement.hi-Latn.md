Class 6 ke bachche ka bag zyada se zyada `4000` gram ka ho sakta hai. **`script.js` likho** taaki click se bag bhare aur kabhi zyada bhaari na ho.

Page par saat buttons `.thing` hain. `data-grams` me wazan hai. Jo cheez bag me hai us par `aria-pressed="true"` hota hai, baaki sab par `aria-pressed="false"`. Shuru me bag khaali hai.

**Aisi cheez par click jo bag me nahi hai**

- Uske baad bag 4000 gram ya usse kam ka ho to cheez andar jaati hai. **Theek 4000 bhi chalega.**
- Wazan zyada ho jaaye to cheez bahar hi rehti hai aur `#weight` nahi badalta. `#message` batata hai ki bag kitne ka ho jaata: `Too heavy: that makes 4350 g`.

**Bag me rakhi cheez par click** use nikaal deta hai, hamesha.

**Do lines**

- `#weight` batata hai ki bag abhi kitne ka hai: `1700 g in the bag`, ya khaali hone par `0 g in the bag`.
- Jaise hi kuch andar jaata ya bahar aata hai, `#message` phir khaali ho jaata hai.

Scale ki sui ko `scale.js` ghumata hai.

**Example.** Bag me 900, 800, 1300 aur 750 gram ki cheezein hain, yaani 3750. Lunch box (600) mana ho jaata hai: `Too heavy: that makes 4350 g`. Geometry box (250) phir bhi aa jaata hai: `4000 g in the bag`, aur message hat jaata hai.
