## Idea

Ek kharab row ki keemat ek ghar honi chahiye, poora round nahi. Isliye do baar poochho: kya file list hai, aur phir har row ke liye, kya ye house hai? Doosra sawaal apna alag function hai, aur `filter` use har row se pooch sakta hai.

## Kadam dar kadam

**1. Error padho.** `Type 'unknown' is not assignable to type 'House[]'` kehta hai ki file ko abhi kisi ne dekha nahi. `Array.isArray(file)` pehli nazar hai. Jawab na ho to wajah return karo aur ruk jao.

**2. Chupke se aaya `any` pehchano.** `Array.isArray` `unknown` ko `any[]` bana deta hai. Wahan se `row.litres` build ho jaata, aur `row.liters` bhi. Ek line sawaal ko wapas laati hai:

```ts
const rows: unknown[] = file;
```

**3. Batao ki house kya hai.** `isHouse` `row is House` return karta hai. `typeof null` `"object"` hai, isliye `null` ko apna alag test chahiye. List bhi object hai, par usme `id` nahi hoti. `litres` ke liye `0` se `20` ki seema `1e999` jaise number ko bhi rokti hai, jise JSON `Infinity` bana deta hai.

**4. Usi se filter karo.** `filter` aise functions ko samajhta hai. Use `isHouse` do, aur `unknown[]` tumhare kuch kahe bina `House[]` ban jaata hai.

**5. Gino aur jodo.** Chhooti hui rows do lengths ka antar hain. Jod sirf achhe houses ka hai, jinke litres ab pakka numbers hain, isliye `+` jodta hai, texts ko chipkaata nahi.

## Aam galtiyan

- **`any[]` par hi kaam karna.** `"2" >= 0` sach hai, kyunki JavaScript text ko khud number bana leta hai. Phir `1.5 + "2"` text `1.52` hai.
- **Ye poochhna ki value bhari dikhti hai ya nahi.** Chai ki dukaan ki id `0` hai, bahar gaya ghar `0` litres leta hai, aur kai notes khaali hain.
- **`filter` ki jagah `every`.** Ek `null` aaya aur kisi ko doodh nahi mila.
- **Filter ke baad `as House[]`.** Compiler maan leta hai, aur page `undefined` chhaapta hai.

## Poora solution

[[code-tabs]]
