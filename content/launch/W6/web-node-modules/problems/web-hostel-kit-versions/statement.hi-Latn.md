Tenzin ka office computer dobara set up hona hai, aur Tenzin poochte hain ki har package ka kaun sa version aayega. **`kit.js` poora karo**, jo teen files padhta hai aur ye batata hai:

- `package.json`: kit ko kaun se packages chahiye, har ek ke saath versions ki **range** jo use manzoor hai. `dependencies` wale kit chalane ke liye chahiye, `devDependencies` wale sirf us par kaam karte waqt.
- `package-lock.json`: pichhli baar chune gaye versions. `npm ci` bilkul yahi install karta hai. `@sarayu/room-map` ka version hai `packages["node_modules/@sarayu/room-map"].version`; isse lambe paths packages ke andar ke packages hain, wo yahan nahi pooche gaye.
- `published.json`: har package ke saare versions, jis order me wo nikle. Purane version ka der se aaya repair sabse aakhir me ho sakta hai.

`node kit.js` har package ki ek line print karta hai, pehle `dependencies`, phir `devDependencies`, `package.json` ke order me:

```
@sarayu/mess-bill ^1.2.0: npm ci 1.4.2, npm update 1.6.0
@sarayu/label-ink ~3.1.0: npm ci 3.1.1, npm update 3.1.4
@sarayu/token-queue 2.0.5: npm ci 2.0.5, npm update 2.0.5
@sarayu/room-map ^0.3.1: npm ci 0.3.1, npm update 0.3.6
@sarayu/menu-check ^4.0.0: npm ci 4.2.0, npm update 4.3.0
```

`npm update` wo sabse naya version leta hai jo range ko manzoor ho:

| Range | Kya manzoor hai |
|---|---|
| `^1.2.0` | `1.2.0` aur usse naye, `2.0.0` se neeche |
| `^0.3.1` | `0.3.1` aur usse naye, `0.4.0` se neeche |
| `~3.1.0` | `3.1.0` aur usse naye, `3.2.0` se neeche |
| `2.0.5` | sirf `2.0.5` |

Teeno hisse numbers hain: `1.10.0` naya hai, `1.9.0` purana.

`node kit.js --omit=dev` me `devDependencies` chhod diye jaate hain. Dono me se koi bhi list gayab ho sakti hai; package nahi, to line nahi.
