Revision card ke front par shlok hai aur back par uska meaning. **`turn.css` aur `turn.js` likho** taaki card palte. Baaki sab diya hua hai; shlok `deck.js` likhta hai.

**Ek card.** `#front` aur `#back` ek hi jagah par hain aur ek hi size ke, jitni oonchai lambi wali ko chahiye. Saara content andar aata hai, phone par bhi.

**Palatna**

- "Turn the card" use palatta hai, aur agli baar dabane par wapas. Jab back upar hai tab uska `aria-pressed` `"true"` hai, warna `"false"`.
- `#card` khud `transform` se ghoomta hai, `0.6s` ke transition ke saath. Back seedha padha jaata hai, ulta (mirror) nahi.
- Palatna poora hone par doosri taraf gayi side par `visibility: hidden` hai, isliye Tab uska button nahi paata.

**Keys aur focus**

- Escape, focus kahin bhi ho, card ko front par laata hai aur focus "Turn the card" par rakhta hai. Front pehle se upar ho to Escape kuch nahi karta.
- "Next verse" hamesha front dikhata hai. Focus dabaye hue button par rehta hai.

**Kam motion.** `prefers-reduced-motion: reduce` wale visitors ke liye sides turant badalti hain: `#card` par koi transition nahi. Radio buttons se aazmao.

**Example.** "Turn the card" dabao: meaning dikhta hai, aur Shift+Tab "I knew it" par jaata hai. Escape dabao: shlok wapas, aur focus "Turn the card" par.
