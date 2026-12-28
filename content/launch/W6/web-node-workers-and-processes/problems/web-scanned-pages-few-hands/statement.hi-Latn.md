Library apni purani hisaab ki kitabein scan karti hai. `reader.js` ka `countLines(dots)` ek page ki lines ginta hai, aur ye dheema hai. Kuch workers, library ke hands, kaam baant lenge. **`pool.js` me `readPages(pages)` likho.** Baaki sab read-only hai; `node scan.js` `order.json` ke pages scan karke `readPages` call karta aur report print karta hai.

`pages` `{ name, dots }` ki list hai; `dots` `Uint8Array` hai, apne `ArrayBuffer` ke saath. `readPages` ek list ka promise lautata hai, **pages ke hi order me**: `{ name, lines }`, ya `{ name, error }` jisme throw hui cheez ka message hai.

**Hands**

- `hands.js` ka `hireHand()` ek worker start karke lautata hai. Use `dots` bhejo, wo lines ka number bhejta hai.
- Ek saath **3 hands**, zyada nahi; pages kam hon to har page ka ek. Khaali hand agla page leta hai.
- Dots **saunpe jaate hain, copy nahi hote**: phir hamari taraf `dots.byteLength` 0 hota hai.
- Phate page par worker throw karta hai aur **usi error ke saath khatam hota hai**. Page ko uska `error` milta hai, baaki sab padhe jaate hain, aur pages bache hon to uski jagah naya aata hai.
- Promise resolve hone par koi hand nahi bachta.

**Chhota order:** sab pages milakar **100,000 bytes** se kam hon to kisi ko hire mat karo. `countLines` khud call karo, results wahi.

```
page-1: 90 lines
page-2: the page is torn
Hands hired: 2
Hands at once: 2
Hands still here: 0
Pages handed over: 2
```
