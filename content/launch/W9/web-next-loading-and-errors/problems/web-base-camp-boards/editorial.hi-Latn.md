## Ek address par kai pages

Layout me aam taur par ek hi jagah khaali hoti hai, `children`. Jis folder ka naam `@` se shuru hota hai wo ek aur banata hai, ek **slot**. Uska naam hi prop ka naam hai, aur wo address me nahi dikhta. Isliye `/camp` ek saath teen pages se banta hai: `page.tsx`, `@radio/page.tsx` aur `@weather/page.tsx`.

Page me do components import karna bhi chalta. Slots se jo extra milta hai wo ye ki har ek apne aap me ek chhota page hai, us sab ke saath jo page ke paas ho sakta hai.

## Har ek ka apna wait, apni mushkil

`@radio/loading.tsx` sirf radio ka fallback hai. Server camp aur taiyaar mausam bhej deta hai, aur radio ki jagah baad me bharti hai. Poore camp ke liye ek hi `loading.tsx` hoti to sabse dheema board tay karta ki kuch bhi kab dikhega.

`@weather/error.tsx` bhi aise hi chalti hai. Error slot ke kinaare par ruk jaata hai. `retry` server se is hisse ke liye phir poochta hai.

Layout ko khud kisi board ka wait nahi karna chahiye. Agar wo sirf ek number dikhane ke liye radio ka await kare, to uske andar ka sab kuch bhi wait karta hai, chahe kitni bhi loading files hon.

## Wo address jise slot nahi jaanta

`@radio/teams/page.tsx` hai hi nahi. `/camp/teams` par slot kya dikhaye?

- **Link par click ke baad** Next.js ko yaad hota hai ki slot kya dikha raha tha, aur wo use rehne deta hai. Isliye aazmaate waqt sab kuch sahi lagta hai.
- **Reload ke baad, ya address type karne par,** yaad rakhne ko kuch nahi. Tab wo `default.tsx` draw karta hai.

Khaali default aisi galti hai jo aasaani se chhoot jaati hai: boards sirf unke liye gayab hote hain jo page reload karte hain ya dost ka bheja link kholte hain. Yahan board har jagah ek jaisa hona chahiye, isliye default wahi page hai:

```tsx
export { default } from "./page";
```

Version 16 me jis slot ko `default.tsx` chahiye aur uske paas na ho, to build fail hota hai. Build paar karne ke liye kai log `notFound()` wali copy kar lete hain. Tab `/camp/teams` ka reload 404 ban jaata hai, jabki teams ka page wahan hai.

## Slots kab

Un hisson ke liye jo saath-saath rehte hain, khud load hote hain aur khud fail hote hain: ek control room, chat ke paas ek feed. Do dabbe jo hamesha saath aate hain, unke liye do components, dono apne-apne `Suspense` me, zyada seedhe hain.

[[code-tabs]]
