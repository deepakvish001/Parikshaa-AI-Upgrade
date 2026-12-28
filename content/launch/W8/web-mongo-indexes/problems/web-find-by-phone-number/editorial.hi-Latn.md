## Idea

Ek mota register socho jisme jobs usi order me hain jisme likhe gaye. Ek phone number dhoondhne ke liye har line padhni padegi. Ab uske saath ek patli kitaab rakho: saare phone numbers, sorted, aur har ek ke saath uske job ka page. Use beech se kholo, left ya right jao, aur kuch hi kadam me pahunch gaye.

Wahi patli kitaab **index** hai. Uske bina database **collection scan** karta hai: saare documents dekhta hai, chahe wapas kitne hi kam de.

## Ek-ek kadam

**1. Sawaal padho.** `jobs.js` `phone` se chunta hai aur `takenOn` se order lagata hai. Inhi do fields ko sorted list chahiye.

**2. Pehla index banao.**

```js
await jobs.createIndex({ phone: 1 });
```

Ek phone ki saari entries saath me hain, isliye database us customer ke jobs dekhta hai aur kisi aur ke nahi.

**3. Order ko bhi index chahiye.** `takenOn` par index ho to sabse naya job ek sire par hota hai. Database wahin se shuru karta hai, das leta hai aur ruk jaata hai. Uske bina use saare jobs dekhne padte hain, tabhi pata chalta hai ki sabse naye das kaun se hain.

**4. Upar ya neeche?** `1` matlab upar, `-1` matlab neeche. Ek field ke liye dono wahi kaam karte hain, kyunki database index par kisi bhi sire se chal sakta hai.

**5. Har start par.** Agar wahi index pehle se hai, to `createIndex` kuch nahi karta. Isliye wo us code me reh sakta hai jo har start par chalta hai.

## `_id` se ek job pehle se tez kyun tha?

MongoDB har collection me `_id` par index khud banata hai. Wahi do documents ko ek jaisa `_id` lene se bhi rokta hai. Use banane ki zaroorat kabhi nahi hoti.

## Har field par index kyun nahi?

Har index ek aur list hai jise sahi rakhna padta hai. Naya job collection me **aur** har index me likha jaata hai, aur har ek memory me jagah leta hai. Index us sawaal ke liye banao jo sach me poocha jaata hai.

## Aam galtiyan

- **Field ka galat naam.** Har document me har field hona zaroori nahi, isliye MongoDB nahi jaan sakta ki `phoneNumber` ek bhool hai. Koi error nahi aata. Har index ke baad meter dekho.
- **Do alag sawaalon ke liye dono fields wala ek index.** `{ phone: 1, takenOn: -1 }` pehle phone se sorted hai. Sabse naya job usme kahin bhi ho sakta hai.
- **Sirf filter ke baare me sochna** aur sort ko bhool jaana.

## Poora solution

[[code-tabs]]
