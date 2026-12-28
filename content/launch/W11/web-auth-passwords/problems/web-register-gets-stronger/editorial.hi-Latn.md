## Idea

Hash isliye dheema hota hai ki file churane wala chor ek second me bas thode se passwords try kar paaye. Machines har saal tez hoti hain, isliye cost ko bhi badhna padta hai. Par hash wapas nahi khulta, isliye purane hash lekar unhe dobara nahi bana sakte. Us ek pal ka intezaar karna padta hai jab server ke paas password hai aur use pata hai ki wo sahi hai: **sahi login ke turant baad**.

## Ek-ek kadam

**1. Pehle check.** `matches` kind aur cost saved text se padhta hai, isliye purane records chalte rehte hain. Jab tak wo `true` na bole, kuch nahi badalna chahiye. Warna kisi ajnabi ka galat password owner ka naya password ban jaata hai.

**2. Kya ye kamzor hai?** Text ke pehle do hisse padho:

```js
return kind !== "scrypt" || Number(cost) < COST;
```

`<` likho, `!==` nahi: agar koi server ab bhi pichhle saal ke `COST` par chal raha hai, to use mazboot hash ko phir kamzor nahi karna chahiye. Aur `Number` lagao, kyunki text ke roop me `"16384"` `"8192"` se chhota hai.

**3. Use badlo.** Naya hash **password se** banao, purane hash se nahi, aur purane hash ke saath `replaceHash` ko do. Store tabhi likhta hai jab purana hash ab bhi wahin ho. Agar owner ne usi pal doosre phone par password badal diya, to purana password wapas nahi aata.

**4. Save fail ho sakta hai.** Owner ne sahi password diya hai, aur purana hash ab bhi chalta hai. Isliye error ko catch karo, hash ke bina ek line print karo, aur unhe andar aane do. Agla login phir koshish karega.

## Aam galtiyan

- Har login par naya hash likhna: zyada kaam, zyada writes, aur faayda kuch nahi.
- Bug dhoondhte waqt poora record ya poora error print kar dena.
- Unhe bhool jaana jo kabhi login hi nahi karte. Unke kamzor hash wahin rehte hain. Kuch mahine baad asli site wo hash hata deti hai aur mail se naya password maangti hai, ya purane hash ko hi mazboot hash se guzaar deti hai.

Kaam par log `argon2` jaisa package lete hain, jiska `needsRehash` kadam 2 ka jawab deta hai, aur aisa database jo row tabhi badalta hai jab purana hash wahin ho. Jab tak saare records mazboot nahi hote, kamzor record ka login jaldi check hota hai: ye kaam poora karne ki ek aur wajah.

## Poora solution

[[code-tabs]]
