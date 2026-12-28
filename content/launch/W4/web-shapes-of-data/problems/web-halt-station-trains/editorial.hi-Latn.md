## Idea

Jab tum object seedha aisi jagah likhte ho jiska type hai, TypeScript use ek-ek field karke milata hai. Ek field zyada ho to bhi error hai, chahe zaroori saare fields maujood hon. Sunne me sakht lagta hai. Yahan isi se wo spelling ki galti pakdi jaati hai jise board chhupa leta hai.

## Kadam dar kadam

**1. Jis field ko koi nahi jaanta.** `'colour' does not exist in type 'Train'`. Type me iska naam nahi, aur page ise padhta bhi nahi. Hata do.

**2. Spelling.** `'laate' does not exist in type 'Train'. Did you mean to write 'late'?` Khatarnak yahi hai. `late?` chhoda ja sakta hai, isliye kuch kam nahi lagta, aur 25 minute late train ke liye board `On time` kehta hai. Naam theek karo, number rehne do:

```ts
{ name: "Rewal Shuttle", leaves: "07:15", platform: 2, late: 25 },
```

**3. Text.** `Type 'string' is not assignable to type 'number'` error `"3"` par khada hai. Board par `Platform 3` sahi dikhta hai. Par platform 3 chuno to train gayab, kyunki text `"3"` kabhi number `3` ke barabar nahi hota.

**4. Nayi train.** Naya object likho aur ek field thodi der ke liye chhod do: `Property 'platform' is missing`. Type hi tumhari checklist hai.

## Aam galtiyan

- **`laate: 25` ko mita dena.** Error gaya, board phir bhi galat hai. Jo error spelling batata hai, wo sudhaar maangta hai.
- **`late: 0` us train par jo samay par hai.** Page ke liye field maujood hai, isliye wo `0 min late` kehta hai. Field chhodna aur zero likhna do alag baatein hain.
- **`as Train[]` list ke baad.** Isse zyada fields wali jaanch band ho jaati hai. `laate` wahin rehta hai, aur koi nahi batata.
- **`: Train[]` hata dena.** Wahi baat: type ke bina list me kuch bhi aa sakta hai.

## Poora solution

[[code-tabs]]
