Salma ka laundry program ek hi file hai, `desk.js`. Prices har mahine badalte hain, aur Salma ko unhe code ke beech me dhoondhna padta hai. **Program ko teen files me baanto.** Jo print hota hai wo wahi rahe:

```
node desk.js shirt:3 towel:2
```

```
Pieces: 5
To pay: ₹34
```

| File | Isme kya hai |
|---|---|
| `prices.js` | Price list, **named** export `prices` ke roop me. Aur koi export nahi |
| `bill.js` | Function `billFor` **default** export, aur `countPieces` **named** export. Prices ye `prices.js` se leta hai |
| `desk.js` | Words padhta hai aur do lines print karta hai |

`prices.js` aur `bill.js` khud kuch print nahi karte.

Ek file `export` se cheez deti hai, aur doosri file `import` se use maangti hai:

```js
export const blocks = ["A", "B"];         // named
export default function greet(name) {}    // default, one per file

import greet, { blocks } from "./hello.js";
```

Node tumhari apni file tabhi dhoondh paata hai jab path `./` se shuru ho aur uske end me `.js` ho.

**Tumhari files doosre bhi use karte hain**

- Agle mahine Salma tumhari `prices.js` ki jagah nayi rakhti hai: export wahi, prices alag, shayad cheezein bhi alag.
- Tenzin ke paas ek aur `desk.js` hai, jo `import billFor, { countPieces } from "./bill.js"` se shuru hoti hai.

Dono ko tumhari baaki files ke saath chalna chahiye. Bag ki har cheez hamesha price list me hoti hai.
