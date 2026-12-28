## Idea

Express aapki file ko upar se neeche dekhta hai. `app.use` ko diya gaya function us raste ka ek stop hai: use request milti hai, jawab milta hai, aur ek teesri cheez, `next`. Har stop par do hi sahi ant hain: jawab bhej do, ya `next()` call karo taaki request agle stop par jaye. Aise function ko **middleware** kehte hain.

`GET` ke liye Rohan ka function `next()` call karta hai. Baaki sab ke liye wo dono me se kuch nahi karta. Wo apni line likhta hai, return ho jaata hai, aur Express ek ishaare ka intezaar karta rehta hai jo kabhi nahi aata. Koi error nahi dikhta, kyunki kuch toota nahi: poochhne wala tab tak rukta hai jab tak thak na jaye.

## Ek-ek kadam

**1. Jawab par mohar lagao.** `res.set("X-Kitchen", "Annapurna")` abhi kuch bhejta nahi. Wo header us jawab par likh deta hai jo koi route baad me bhejega.

**2. Har request ko aage bhejo.** Method par sirf log wali line tiki hai. `next()` function ki aakhri line hai, kisi bhi `if` ke bahar, isliye koi raasta request ko bhool nahi sakta.

**3. Ise routes ke upar rakho.** Jis request ko apna route mil gaya, uska jawab wahin ho jaata hai, wo aur neeche nahi jaati. Jo sabse upar hai use sab dekhte hain: `GET`, `POST`, aur bina route wala address bhi. Express apna `404` page usi jawab par banata hai, isliye mohar us par bhi hoti hai.

## Aam galtiyan

- **Har route me alag mohar.** In teen routes ke liye chal jaata hai. Anjaan address ke `404` ka koi route nahi, aur kal ke naye route me aap ise bhool jaoge.
- **Pehle `next()`, mohar uske baad.** Tab tak route jawab bhej chuka hota hai, aur header jud nahi sakta: "Cannot set headers after they are sent".
- **Mohar sirf `GET` ke raaste par.** `POST` ke jawab ko bhi mohar chahiye.
- **`next` bina brackets ke.** Isse function ka sirf naam liya, aur request pehle ki tarah atki rehti hai.

## Poora solution

[[code-tabs]]
