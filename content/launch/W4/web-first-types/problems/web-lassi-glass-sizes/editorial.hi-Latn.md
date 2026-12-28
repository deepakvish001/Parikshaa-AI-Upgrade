## Idea

`string` me duniya ka har text chalta hai, isliye `"meduim"` bhi `"medium"` jitna hi theek hai. Shabdon ka union sirf wahi shabd leta hai jo tumne likhe. Uske baad compiler tumhari spelling padhta hai, har us file me jahan ye type istemal hota hai.

## Kadam dar kadam

**1. Shabd likho.**

```ts
export type Size = "small" | "medium" | "large";
export type Taste = "plain" | "sweet" | "salted";
```

Page par kuch nahi badalta. Par teen errors aate hain, har chook ke liye ek.

**2. "No overlap" ko padho.** `This comparison appears to be unintentional because the types '"medium" | "large"' and '"meduim"' have no overlap`. Seedhi baat: yahan `size` sirf medium ya large ho sakta hai, isliye wo `"meduim"` ke barabar kabhi nahi hoga. Ye line kabhi chali hi nahi, aur daam girkar `0` par pahunch gaya. `"salty"` ke saath bhi yahi hua.

```ts
if (size === "medium") return 45;
```

Dekho, message me `"small"` nahi hai. Upar wali line uske liye pehle hi return kar chuki hai, aur TypeScript ye hisaab rakhta hai.

**3. "Did you mean" ko padho.** `Type '"Large"' is not assignable to type 'Size'. Did you mean '"large"'?` Bade aur chhote akshar alag gine jaate hain. `"Large"` ke saath button aisa glass deta tha jiska koi daam hi nahi.

```ts
if (size === "medium") return "large";
```

## Aam galtiyan

- **Spelling theek karke `string` chhod dena.** Page aaj sahi hai, par agli chook phir chup rahegi.
- **Type me `"meduim"` jod dena.** Error gaya, galat shabd pakka ho gaya, aur page ab bhi `₹0` maangta hai.
- **Error wali line mita dena.** Tab medium glass ka koi daam hi nahi bachta.
- **Large ke baad phir se shuru karna.** `bigger` ke paas large ke upar kuch nahi, isliye jo size mila wahi lautata hai.

## Poora solution

[[code-tabs]]
