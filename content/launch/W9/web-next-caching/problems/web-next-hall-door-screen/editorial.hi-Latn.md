## Gaps wala frame

`cacheComponents` ke saath page ya to static ya dynamic nahi hota. Next.js build ke waqt jo bana sakta hai bana leta hai, aur wahi **frame** hai: yahan heading, hall aur dono fallbacks. Frame har visitor ko turant bheja jaata hai. Gaps usi jawab me bharte hain, har ek tab jab uska hissa taiyaar ho. Ise partial prerendering kehte hain.

Gap `<Suspense>` se shuru hota hai. Wo do baatein tay karta hai: tab tak kya dikhega, aur **kaun saath me intezaar karega**. Pehle version me sab ek hi gap me tha, isliye sabse dheemi line ne baaki teen ko rok rakha tha.

## Teen hisse, teen tarah

- **Camp** sabke liye ek hai. `"use cache"` component par bhi chalta hai, aur jo usne banaya use rakh leta hai. Isliye wo frame ka hissa hai.
- **Greeting** cookie padhti hai. Wo tabhi pata chalti hai jab koi aaye, aur sirf usi insaan ke liye hai. Use kabhi rakha nahi jaata, par wo tez hai.
- **Beds** abhi ke hisaab se sahi hone chahiye. `connection()` kehta hai ki wo visitor ka intezaar karte hain.

Aakhri dono ko ek gap me rakho, to greeting 300 ms us number ka intezaar karti hai jiski use zaroorat hi nahi.

[[code-tabs]]

## Achha fallback

Uska size lagbhag utna hota hai jitna aane wali cheez ka, taaki kuch uchhle nahi. Aur wo batata hai ki kya chal raha hai: `Counting the beds…` `Loading…` se zyada batata hai.
