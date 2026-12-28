Kolhapur bus stand par har gate ka apna announcer hai. Jo buses taiyaar hain unhe tick karo, aur loudspeaker ek line bolta hai. **`announcer.ts` me type `Announce` aur function `announcer` likho.** Baaki files fixed hain; `main.ts` dikhata hai ki dono kaise use hote hain.

`announcer("Gate 2")` line nahi deta. Wo **ek function** deta hai, aur wo function har call par ek line deta hai. `Announce` usi ki type hai: wo **kitne bhi route names** leta hai, ek ke baad ek, aur text deta hai. To `announce()`, `announce("Gokak")` aur `announce("Gokak", "Panaji")` teeno sahi hain.

Line me kya aata hai:

- Ek naam: `Gate 2, call 1: Gokak`
- Zyada naam, diye gaye order me, commas ke saath aur aakhri se pehle `and`: `Gate 2, call 2: Belagavi, Gokak and Panaji`
- Koi naam nahi: `Gate 2: no bus now`. Isme call number kharch nahi hota.

Har announcer apni calls khud ginta hai, 1 se. Doosra announcer phir 1 se shuru karta hai, chahe gate wahi ho: "Change shift" yahi karta hai.

`rules.ts` me wo lines hain jinhe types ko rokna hai, har ek `@ts-expect-error` ke neeche. Jo line nikal jaaye wo khud error ban jaati hai, aur error ke saath Submit pass nahi hota. `announcer.ts` me `any` ya `as` mat lagao.

**Example.** Gate 1 par Pune aur Satara tick karke announce karo: `Gate 1, call 1: Pune and Satara`. Phir se announce karo to number 2 hota hai.
