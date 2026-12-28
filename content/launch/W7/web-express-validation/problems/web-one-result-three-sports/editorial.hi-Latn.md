## Idea

Ek bada shape jisme har field optional ho, kabhi nahi keh sakta ki "race me time zaroori hai". Usme `timeMs` ke bina race bhi chali jaati hai, aur goals wala jump bhi. Asal me result **teen me se ek shape** hai, aur kaunsa, ye `kind` batata hai. Isliye: `kind` dekho, shape chuno, body ko sirf usi shape se milao.

## Ek-ek kadam

**1. Teen strict shape.** Har ek ki saari fields zaroori hain, aur `kind` ek tay word hai:

```js
z.strictObject({ kind: z.literal("race"), athlete: Name, timeMs: … })
```

`strictObject` doosre khel ki field ko galti maanta hai. Seedha `z.object` use chupchaap chhod deta.

**2. Sahi union.** `z.discriminatedUnion("kind", [...])` ko pata hai ki faisla kaunsi field karti hai. Race ke liye wo sirf race ki galtiyan deta hai. Anjaana word ho, `kind` na ho ya body khaali ho, to ek hi galti deta hai, path `["kind"]` ke saath.

`z.union` ko nahi pata ki faisla kaun karta hai. Wo teeno shape try karta hai. Koi fit na ho to aksar ek hi galti deta hai jiska path khaali hota hai, aur asli galtiyan uske andar chhupi rehti hain.

**3. Foul.** `Centimetres.nullable()` list me `null` ko aane deta hai, par number ke alawa aur kuch nahi. Galat attempt ka path `["attempts", 1]` hota hai; pehla hissa field hai. Do galat attempts do issue hain par field ek hai, isliye `Map` har field ko ek baar rakhta hai.

**4. Summary, ek-ek kind karke.** Check ke baad `kind` par `switch` surakshit hai: `"jump"` wale case me attempts pakka hain.

- **Jump:** foul nikaalo, phir sabse lamba lo. Kuch na bache to best hai hi nahi: `null`.
- **Match:** pehle barabari poochho, phir kiske goal zyada hain.

## Aam galtiyan

- **Foul ke saath `Math.max`.** `Math.max(null, null)` ka jawab `0` hai. 0 cm ka jump jhooth hai; "koi sahi jump nahi hua" sach hai.
- **Teen case, do jawab.** `homeGoals > awayGoals ? home : away` har barabari ka match away team ko de deta hai.
- **Gayab field dhoondhne ke liye `if (!homeGoals)`.** 0 goal bhi goals ki asli ginti hai.
- **Haath se bane shapes ek seedhe object me.** `shapes[kind]` me kind `"constructor"` ho to kuch mil jaata hai jo shape hai hi nahi. `Map` ya `Object.hasOwn` use karo.

TypeScript me yahi idea ek union hai jise ek field alag karti hai, aur `z.infer` isi schema se wo type bana deta hai.

## Poora solution

[[code-tabs]]
