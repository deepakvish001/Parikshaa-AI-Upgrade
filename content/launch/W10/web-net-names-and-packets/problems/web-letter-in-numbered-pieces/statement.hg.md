**Function `joinPieces(total, pieces)` likho, jo numbered pieces se recipe wapas jode, ya bataye ki kaunse pieces nahi aaye.** Pieces kisi bhi order me aate hain, kuch ek se zyada baar, kuch kabhi nahi.

`total` batata hai ki recipe kitne pieces me kati thi. `pieces` `[number, text]` ka array hai, aane ke order me; `number` number hai aur `text` string. Numbers `1`, `2`, `3` aur aage hain.

- Agar `1` se `total` tak har piece kam se kam ek baar aaya, to poori recipe return karo: texts apne number ke order mein, har piece **ek baar**, beech mein kuch bhi jode bina.
- Agar nahi, to word `missing` return karo, phir un **saare** pieces ke numbers jo kabhi nahi aaye, sabse chhota pehle, har number se pehle ek space.

Jab koi piece dobara aata hai, uska text pehle jaisa hi hota hai. Text mein `-` space ki jagah hai, taaki piece mein asli space kabhi na ho; use waise hi rehne do.

Function ke aas paas ka program input padhta hai aur jo tum return karo wo print karta hai.
