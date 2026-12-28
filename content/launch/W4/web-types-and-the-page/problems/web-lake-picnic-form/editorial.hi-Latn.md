## Idea

`FormData` wahi rakhta hai jo form bhejta: name aur entry ke jode. `get(name)` us name ki pehli entry deta hai, aur uska type poori kahani bata deta hai: `File | string | null`. Text field se text milta hai, file field se `File`, aur jo name hai hi nahi usse `null`.

Yahan do khaali cheezein alag dikhti hain. **Khaali text field** bheja jaata hai, text `""` ke saath. **Bina tick wala box** bheja hi nahi jaata, isliye `null` milta hai.

## Kadam dar kadam

**1. Dekho ki starter kya chhupata hai.** Template kisi bhi cheez ko text bana deta hai, `null` ko bhi. Isliye `guest` aur `bring` par koi error nahi hai, aur isliye slip `Brings 1: null` kehti hai. Compiler khush hai, aur page galat hai.

**2. Text, ya kuch nahi.**

```ts
const entry = data.get(name);
return typeof entry === "string" ? entry.trim() : "";
```

Is sawaal ke baad TypeScript `trim` chalane deta hai.

**3. Ek box: entry hai ya nahi?** `data.get("bus") !== null` asli `boolean` hai, aur `data.has("bus")` bhi.

**4. Ek name ke kai boxes.** `getAll` har tick kiya hua deta hai, form ke order me, aur koi na ho to khaali array. Uski entries files bhi ho sakti hain, isliye `typeof` wala `filter` `string[]` chhodta hai.

**5. Guest.** Koi nahi ke liye `Slip` ko `null` chahiye. Pehle trim karo, phir `""` ko khud `null` banao. `has("guest")` se madad nahi milti: text field hamesha wahan hota hai.

## Aam galtiyan

- **Kai boxes ke liye `get`.** Wo pehla deta hai, aur baaki ke baare me kuch nahi kehta.
- **`!== undefined`.** Ye build ho jaata hai. Par `null` `undefined` nahi hai, isliye sab bus me baith jaate hain.
- **Trim se pehle `""` poochhna.** Teen spaces `""` nahi hain. Slip `Guest:` kehti hai aur naam nahi.
- **`as string`.** Form me field ka name badlo aur `null.trim()` page ko rok deta hai, editor me pehle koi error nahi aata.

## Poora solution

[[code-tabs]]
