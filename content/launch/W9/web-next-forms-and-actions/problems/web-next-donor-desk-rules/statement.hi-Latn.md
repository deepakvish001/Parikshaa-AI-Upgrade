**`app/actions.ts` me `putOnList` poora karo** taaki blood camp ki list me sirf fit donor aaye, **form koi bhi bheje**. `/` wale desk form me `min`, `max` aur `required` hain, par `/tablet` ka purana form kuch check nahi karta aur usi action ko call karta hai.

`app/actions.ts` me `putOnList` poora karo, taaki list me sirf wahi donor aaye jo rules me aata hai, **form chahe koi bhi bheja jaaye**:

- **Name:** khaali na ho. Dono taraf ke spaces hata do; sirf spaces wala naam khaali hai.
- **Age:** 18 se 65 tak ka poora number. 18 aur 65 dono chalte hain.
- **Weight:** 45 ya zyada. Isme decimal ho sakta hai, jaise `72.5`.

Teeno me se ek bhi galat ho, na ho, ya jahan number chahiye wahan number na ho, to kuch nahi judta. Is problem me koi message nahi maanga gaya.

**Example.** `/tablet` par `Rohan Das`, age `17` aur weight `60` se kuch nahi badalta: `/` ki list me ab bhi sirf `Meher Irani, 34 years, 58 kg` hai. `/` par `Joseph Kurian`, `41` aur `72.5` se line `Joseph Kurian, 41 years, 72.5 kg` judti hai.
