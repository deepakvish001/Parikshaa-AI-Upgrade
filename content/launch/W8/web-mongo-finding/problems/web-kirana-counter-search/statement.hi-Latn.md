Sharma Kirana Store ke counter par Imran do-teen letters type karta hai, aur screen par tabhi dikh jaana chahiye ki wo kya dhoondh raha hai.

**`suggest.js` me `suggest(products, typed)` likho.** `server.js` taiyaar hai aur `GET /suggest?q=tata` par ise call karta hai. `typed` hamesha text hota hai. Do lists wala object return karo:

| Field | Usme kya hai |
|---|---|
| `names` | mile hue items ke naam, A se Z, zyada se zyada pehle 5 |
| `brands` | **saare** mile hue items ke brands, sirf un 5 ke nahi; har brand ek baar, A se Z |

- Item tab milta hai jab uska `name` type kiye hue text se **shuru** ho. Letters bade hon ya chhote: `tata`, `TATA` aur `Tata` se wahi items milte hain.
- Type kiye hue text ke aage aur peeche ke spaces nahi gine jaate.
- Baaki har letter aur nishaan ka matlab bas wahi khud hai. `3.5` se `3.5 mm earphone` milta hai par `365 Soap` nahi, aur `(` se wo naam milte hain jo bracket se shuru hote hain.
- Khule saamaan me `brand` hota nahi, ya `brand` `null` hota hai. Wo `names` me aata hai, par `brands` me `null` kabhi nahi hota.
- Kuch type nahi kiya, ya sirf spaces, ya kuch mila hi nahi, to dono lists `[]` hain.

Example: dukaan me Britannia ke `Good Day (cashew) 75 g` aur `Good Day (butter) 75 g` hain, aur bina brand ka `Good jaggery 1 kg`. `GET /suggest?q=good` ka jawab

```json
{
  "names": ["Good Day (butter) 75 g", "Good Day (cashew) 75 g", "Good jaggery 1 kg"],
  "brands": ["Britannia"]
}
```
