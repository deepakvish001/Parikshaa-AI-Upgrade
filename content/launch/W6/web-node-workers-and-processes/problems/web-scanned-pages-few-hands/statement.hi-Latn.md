Library apni purani hisaab ki kitabein scan karti hai. `reader.js` ka `countLines(dots)` ek page par likhi lines ginta hai, aur ye dheema kaam hai. Kuch workers, yaani library ke hands, ise baant lenge. **`pool.js` me `readPages(pages)` likho.** Baaki sab read-only hai; `node scan.js` `order.json` ke pages scan karta hai, `readPages` ko call karta hai aur report print karta hai.

`pages` `{ name, dots }` ki list hai, jisme `dots` ek `Uint8Array` hai apne khud ke `ArrayBuffer` ke saath. `readPages` ek list ka promise lautata hai, har page ka ek result, **pages ke hi order me**: `{ name, lines }`, ya `{ name, error }` jisme throw hui cheez ka message hai.

**Hands**

- `hands.js` ka `hireHand()` ek worker start karke lautata hai. Use `dots` bhejo, wo lines ka number wapas bhejta hai. Phir wo agle page ke liye khaali hai.
- 3 ya zyada pages hon to **3 hands** ek saath kaam karte hain, usse zyada kabhi nahi. Pages kam hon to har page ka ek hand. Khaali hand agla page leta hai; uske liye naya hire mat karo.
- Dots **saunpe jaate hain, copy nahi hote**: uske baad hamari taraf `dots.byteLength` 0 hota hai.
- Phate page par worker throw karta hai, aur **usi error ke saath khatam ho jaata hai**. Is page ko uska `error` milta hai, baaki sab phir bhi padhe jaate hain. Jab tak pages baaki hain, khoye hand ki jagah naya hand aata hai.
- Promise resolve hone par koi hand bacha nahi hota.

**Chhota order:** sab pages milakar **100,000 bytes** se kam hon to kisi ko hire mat karo. `countLines` khud call karo, results wahi, phate pages ke bhi.

```
page-1: 90 lines
page-2: the page is torn
Hands hired: 2
Hands at once: 2
Hands still here: 0
Pages handed over: 2
```
