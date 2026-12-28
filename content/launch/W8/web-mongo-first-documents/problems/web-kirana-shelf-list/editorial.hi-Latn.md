## Idea

Ek collection me das documents ho sakte hain ya das lakh. Isliye `find()` poora dher haath me nahi deta. Wo ek **cursor** deta hai: aisa object jo sawaal jaanta hai aur maangne par jawab laata hai. Chhoti dukaan me `toArray()` se sab ek saath maang sakte ho.

Ginti alag baat hai. Kitne cards hain, ye jaanne ke liye unhe tumhare program tak dhone ki zaroorat nahi. `countDocuments` unhe wahin ginta hai jahan wo pade hain, aur ek number bhejta hai.

## Ek-ek kadam

**1. Cursor se list.**

```js
const list = await products.find().toArray();
```

`find()` ko khud `await` nahi chahiye, kyunki abhi kuch laaya hi nahi gaya. `toArray()` ko chahiye, kyunki ab documents safar karte hain.

**2. Har ek ko print karo.** List par ek normal `for...of` loop. Khaali dukaan me list `[]` hai, loop chalta hi nahi, aur alag case ki zaroorat nahi padti.

**3. Do ginti.** Bina argument ke `countDocuments()` sab kuch ginta hai. `{ onShelf: true }` ke saath wo un documents ko ginta hai jinke field me bilkul wahi value hai. Is object ko **filter** kehte hain, aur `find` bhi aisa hi object leta hai.

## Aam galtiyan

- **Cursor ko list samajhna.** `products.find().length` `undefined` hai, error nahi, isliye us tak ka loop zero baar chalta hai aur chupchaap kuch print nahi hota.
- **0 se upar wala `stock` ginna.** Wo batata hai ki dukaan ke andar kya hai, ye nahi ki shelf par kya hai. Wahi field lo jiska matlab wahi hai jo poocha gaya.
- **Bina `await` ki ginti.** Tab line ban jaati hai `3 items, [object Promise] on the shelf`.
- **`findOne()`.** Wo ek hi document deta hai, jo sabse pehle mile.

## Poora solution

[[code-tabs]]
