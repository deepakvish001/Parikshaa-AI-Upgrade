**`turn.css` aur `turn.js` likho** taaki revision card palte. Front par shlok, back par meaning. Baaki diya hai; shlok `deck.js` likhta hai.

**Ek card.** `#front` aur `#back` ek hi jagah, ek size, lambi side jitni oonchai. Sab andar aaye, phone par bhi.

**Palatna**

- "Turn the card" palatta hai, dobara dabane par wapas. Back upar ho to `aria-pressed` `"true"`, warna `"false"`.
- `#card` khud `transform` se ghoome, `0.4s` transition. Back seedha padha jaaye, mirror nahi.
- Palatne ke baad chhupi side par `visibility: hidden`, taaki Tab uska button na paaye.

**Keys aur focus**

- Escape, kahin se bhi, card front par laaye aur "Turn the card" par focus. Front upar ho to kuch nahi.
- "Next verse" hamesha front dikhaye. Focus dabaye button par rahe.

**Kam motion.** `prefers-reduced-motion: reduce` par sides turant badlen: `#card` par transition nahi. Radio buttons se aazmao.

**Example.** "Turn the card": meaning dikhta hai, Shift+Tab "I knew it" par. Escape: shlok wapas, focus "Turn the card" par.
