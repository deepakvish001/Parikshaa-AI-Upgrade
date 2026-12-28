## Idea

`localStorage` apne hi variable jaisa lagta hai, par wo bahar ka data hai. Use tumhare page ke purane version ne likha, ya kisi tab ne jo jaldi band ho gaya, ya kisi ne developer tools me. Tumhare types aaj ke code ke baare me hain, pichhle saal ke nahi. Isliye saved text ko wahi saavdhaani chahiye jo kisi ajnabi ke text ko, aur ek sawaal aur: kya ye wo shape hai jo hum pehle likhte the?

## Kadam dar kadam

**1. Khulne ke tareeke gino.** Chaar hain: naya, wapas, laaya hua, toota. Har ek ka ek plan aur ek vaakya hai. Agar `read` hamesha chaar me se ek return kare, to baaki page ko kabhi gayab plan nahi milta.

**2. Har shape ko alag poochho.** `isPlan` is saal ki shape poochhta hai, list ke har din tak. `isLastYears` purani shape poochhta hai. Dono ek doosre ko nahi jaante, isliye agle saal ka badlaav teesra function jodega aur kuch aur nahi chhuega.

**3. Purane plan ko naya banao.** Din ek hi text me the. Text par nahi, `week` par chalo:

```ts
week.filter((day) => names.includes(day))
```

Kram sahi hai, do baar likha din ek baar aata hai, anjaan naam gaya, aur natija `Day[]` hai, tumhare kisi vaade ke bina.

**4. Likhne se pehle sambhalo.** Raw text pehle `tiffin-plan-broken` me jaata hai. Uske baad usual plan uski jagah le sakta hai. Us insaan ke paas kya tha, ye koi ab bhi dekh sakta hai.

**5. Naya banaya plan turant save karo.** Agli baar page ko is saal ki shape milti hai, aur purana raasta har insaan ke liye sirf ek baar chalta hai.

## Aam galtiyan

- **Sirf toote text ko pakadna.** `null`, `[]` aur `"2"` tiffins wala plan, teeno bina error ke parse hote hain. `catch` unhe kabhi nahi dekhta.
- **Pehle save, phir alag rakhna.** Tab alag rakha text usual plan hai, aur insaan ka apna plan gaya.
- **Gayab number ke liye `||`.** `0` tiffins ek pause hai. `|| 1` cook ko phir shuru kar deta hai.
- **`saved as Plan`.** Pichhle saal ke `"Mon, Wed, Fri"` me bhi `length` aur `includes` hain, isliye kuch crash nahi hota. Page bas 13 din gin leta hai.

## Poora solution

[[code-tabs]]
