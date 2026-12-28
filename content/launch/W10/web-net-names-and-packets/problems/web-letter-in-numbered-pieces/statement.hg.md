Nani apne gaon se kamzor network par ek recipe bhejti hain. Network lamba text ek baar mein nahi le jaata: text chhote **pieces** mein kata jaata hai, aur har piece apne number ke saath akela chalta hai, `1`, `2`, `3` aur aage. Pieces kisi bhi order mein pahunch sakte hain. Kuch ek se zyada baar aate hain, aur kuch kabhi nahi aate.

**Function `joinPieces(total, pieces)` likho.** `total` batata hai ki recipe kitne pieces mein kati thi. `pieces` ek array hai jisme `[number, text]` aane ke order mein hain; `number` ek number hai aur `text` ek string.

- Agar `1` se `total` tak har piece kam se kam ek baar aaya, to poori recipe return karo: texts apne number ke order mein, har piece **ek baar**, beech mein kuch bhi jode bina.
- Agar nahi, to word `missing` return karo, phir un **saare** pieces ke numbers jo kabhi nahi aaye, sabse chhota pehle, har number se pehle ek space.

Jab koi piece dobara aata hai, uska text pehle jaisa hi hota hai. Text mein `-` space ki jagah hai, taaki piece mein asli space kabhi na ho; use waise hi rehne do.

Function ke aas paas ka program input padhta hai aur jo tum return karo wo print karta hai.
