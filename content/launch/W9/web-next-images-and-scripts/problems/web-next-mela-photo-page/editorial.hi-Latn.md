## Import jo apna size jaanta hai

`import potter from "./potter.svg"` tumhe drawing nahi deta. Wo ek chhota object deta hai jisme file ka final address, uski width aur height hoti hai, jo site build hote samay padhi jaati hai. `Image` us object ko `src` me leta hai aur dono numbers `<img>` par likh deta hai. Koi unhe type nahi karta, isliye koi galat bhi type nahi karta, agle hafte file badal jaaye tab bhi.

Phir style sheet kehti hai `width: 100%` aur `height: auto`. Do numbers se browser shape ke hisaab se height nikaal leta hai, picture ka ek byte aane se bhi pehle. Captions shuru se apni aakhri jagah par hote hain.

Chaaron ko ek hi size dena aam galti hai. Office me sab theek dikhta hai, kyonki files turant aa jaati hain. Slow phone par oonchi potter wali picture text ko neeche dhakel deti hai, jab koi use padh raha hota hai.

## Pehli abhi, baaki baad me

Jab tak kaha na jaaye, `Image` lazy hota hai. Neeche ki pictures ke liye ye sahi hai, aur pehli screen wali ke liye galat: lazy picture ko tab tak rukna padta hai jab tak browser layout na nikaal le. Isliye pehli ko `loading="eager"` milta hai. `fetchPriority="high"` ek kadam aage jaata hai aur use doosri files se pehle rakhta hai. Akela wo zyada madad nahi karta, kyonki wo lazy loading ko band nahi karta.

Agar har picture urgent hai to koi bhi nahi hai. Chaar eager pictures ek patle connection ko baant leti hain, aur pehli picture pehle se bhi der me aati hai.

[[code-tabs]]

Purane articles me `priority` milta hai. Version 16 se wo deprecated hai: `loading="eager"` ke saath `fetchPriority="high"` likho, ya `preload`, jab browser ko picture ke baare me page ke head me hi pata chalna chahiye.
