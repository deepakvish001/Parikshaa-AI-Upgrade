## Idea

**Transform** streams ki line ke beech ka ek stage hai: kuch andar jaata hai, kuch aur bahar aata hai. Uska `_transform` har tukde ke saath call hota hai. Mushkil ye hai ki tukda line nahi hota. Wo bas utne bytes hain jitne disk ya network ke paas taiyaar the. Isliye stage ko apni yaaddasht chahiye: wo **rest** jo abhi poori line nahi bana.

## Ek-ek kadam

**1. Bytes se akshar.** `StringDecoder` wo akshar deta hai jo poore hain, aur kate hue akshar ke bytes agle tukde tak rakhta hai.

**2. Poonchh rakh lo.** `split("\n")` ke baad aakhri hisse ka line end abhi nahi aaya. Use nikaalo aur agle tukde ke aage jodo:

```js
const lines = (this.#rest + this.#decoder.write(piece)).split("\n");
this.#rest = lines.pop();
```

Tukda theek `\n` par khatam hua ho to rest `""` hai, aur ye bhi sahi hai.

**3. Ek andar, kitne bhi bahar.** Har line ke liye `this.push()` call karo, ya ek baar bhi nahi, aur phir `done()`. Isse agla tukda maanga jaata hai.

**4. `_flush`.** Ye ek baar call hota hai, jab andar kuch aur nahi aana aur stream khatam hone se pehle. Aakhri line yahan nikalti hai.

**5. Raaste me pack karo.** Gzip bhi tumhare jaisa ek Transform hai, to wo bas ek aur stage hai. `node:stream/promises` ka `pipeline` stages ko jodta hai, file likhe jaane tak rukta hai, aur kisi bhi stage ka error tum tak laata hai.

## Aam galtiyan

- **`_flush` nahi.** Sab chalta hai, jab tak koi book bina aakhri `\n` ke na aaye.
- **`piece.toString()`.** Hindi ke akshar me 3 bytes hote hain; do hisson me kata to `�` ban jaata hai.
- **`pipe` ke baad `pipe`.** `pipe` data aage deta hai, error nahi: book na mile to program hi khatam. Aur `pack` file se pehle khatam ho jaata hai.

## Poora solution

[[code-tabs]]
