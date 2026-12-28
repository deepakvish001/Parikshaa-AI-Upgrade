## Idea

Bahar poochhe gaye sawaal me time lagta hai, aur jawab sawaalon ke order me nahi aate. Jab Rampur ka jawab Sitapur ke baad aata hai, uska function phir bhi chalta hai aur state set kar deta hai. Tab page Sitapur ke naam ke neeche Rampur ke days dikhata hai.

Tum purane jawab ko jaldi nahi la sakte. Par use bekaar kar sakte ho. Effect ka clean-up theek tab chalta hai jab call purana hota hai: agle run se pehle, aur jab component hat jaata hai.

## Kadam dar kadam

**1. Har run ko apna nishaan milta hai.**

```tsx
let current = true;
askVillage(village).then(
  (answer) => { if (current) setLine({ state: "answered", answer }); },
  () => { if (current) setLine({ state: "broken" }); },
);
return () => { current = false; };
```

`current` har run me naya banta hai, aur dono functions apne run wala rakhte hain. Doosra gaon chunne se sirf purana nishaan band hota hai.

**2. Dono taraf guard lagao.** Tooti line bhi ek jawab hai. Doosre `if` ke bina purani failure naye gaon ko dhak deti hai.

**3. Gaon chunte hi wait shuru karo.** Ye ek click hai, isliye effect nahi chahiye: handler gaon set karta hai aur line ko wapas `waiting` karta hai. Purane days usi draw me chale jaate hain.

**4. Ek line ke liye ek state.** `waiting`, `broken` aur `answered` ek saath sach nahi ho sakte, aur jawab sirf `answered` ke paas hai. Type `Line` yahi kehta hai.

Tum purana call khatam bhi kar sakte ho: `askVillage` ko `AbortController` ka signal do aur clean-up me `abort()` bulao. Tab promise `AbortError` ke saath fail hota hai, aur use tooti line ki tarah nahi dikhana hai.

## Aam galtiyan

- **Guard hi nahi.** Tab tak sahi jab tak har gaon order me jawab de. Der se aane wala jeet jaata hai.
- **Naam par chalna.** Jawab gaon ke naam se rakhna, ya `answer.village === village` milana, safe lagta hai. Rampur, Sitapur, Rampur ke baad ye pehle call ko andar aane deta hai, purane timetable ke saath: Friday ki jagah Thursday.
- **Sirf jawab par guard.** Page kehta hai ki Bhanpur ki line tooti, jabki wo Sitapur ki thi.
- **Chunne par kuch wapas nahi kiya.** Naya gaon purane gaon ke days ke upar khada hai.

## Poora solution

[[code-tabs]]
