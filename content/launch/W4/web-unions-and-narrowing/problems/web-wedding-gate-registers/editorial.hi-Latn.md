## Idea

Koi field shape ka naam nahi batata. Par dono shapes ki keys alag hain, aur `in` yahi poochta hai: kya is object me ye key hai? Uske peeche ki value wo nahi dekhta. TypeScript is sawaal ko samajhta hai aur uske baad shape jaanta hai.

## Kadam dar kadam

**1. Error padho.** `Property 'phone' does not exist on type 'Family'`. Page par yahi line `Pillai family, phone undefined` chhaapti hai.

**2. Key poochho, aur jaldi return karo.**

```ts
if ("phone" in entry) {
  // here entry is a Guest
  return entry.phone ? `${entry.name}, phone ${entry.phone}` : `${entry.name}, no phone`;
}
// only a Family can get here
```

Guest ka kaam `if` ke andar hi khatam. Uske neeche `entry.village` aur `entry.count` chalte hain, bina doosre sawaal ke aur bina `else` ke.

**3. Do sawaal, isi order me.** Pehla: kaunsi shape hai? Doosra: value bhari hai ya nahi? Doosre ke liye `entry.phone ? … : …` sahi hai, kyunki yahan `undefined` aur `""` ka text ek hi hai. Pehle ke liye wo galat hai.

**4. Jodo aur sort karo.** `[...guests, ...families]` dono shapes ki nayi list hai. `name` dono me hai, isliye sort ko kuch poochna nahi padta, aur dono registers jaise the waise rahte hain.

## Aam galtiyan

- **Guest pehchaanne ke liye `"phone" in entry && entry.phone`.** Ravi ke paas key hai par number nahi, isliye wo guest nahi gina jaata. Jis family ka village nahi likha, uske saath bhi yahi hota hai, aur uska count kho jaata hai.
- **`count` ko true ya false ki tarah jaanchna.** `0` false hai, isliye Das family 1 insaan gini jaati hai.
- **Ek register ke neeche doosra.** Har line hai, par gate wale ko do baar dhoondhna padta hai.
- **`as` ke saath har field optional.** Lines sahi dikhti hain. Par ab compiler family se phir phone maangne deta hai, aur bug wahi tha.

## Poora solution

[[code-tabs]]
