**`carry(tables, start, address, limit)` likho: packet ko router se router follow karo aur batao ki wo kahan aur kaise khatam hota hai.** Har **router** ke paas ek table hai.

Table ki ek line `block target` hoti hai. Block `a.b.c.d/p` un sab addresses ko cover karta hai jinke pehle `p` bits (32 mein se) `a.b.c.d` jaise hi hain. Yaani `/32` ek address cover karta hai aur `/0` sab. Target agle router ka number hai, ya `here`: ye router packet khud pahuncha deta hai.

Har packet ka ek destination address aur ek **hop limit** hota hai. Jis router ke paas packet hai wo ye karta hai, isi kram mein:

1. Wo aisi lines dhoondhta hai jinka block destination ko cover karta hai. Ek bhi nahi, to packet yahin khatam: `no route`.
2. Cover karne wali lines mein se wo **sabse bade** `p` wali leta hai, chahe wo table mein kahin bhi ho.
3. Target `here` hai to packet yahin khatam: `delivered`. Ab hop limit se koi farq nahi padta.
4. Warna wo hop limit mein se 1 ghatata hai. Isse wo `0` ho jaaye to packet gira diya jaata hai aur yahin khatam: `hop limit`. Nahi to packet target router par jaata hai, jo phir step 1 se shuru karta hai.

Tables galat bhi ho sakti hain aur packet ko gol gol ghuma sakti hain.

`tables[r]` router `r` ki lines ka array hai (routers 1 se gine jaate hain), har line `{ block, length, next }`: `block` address hai, 0 se 2^32 − 1 tak ka poora number, `length` `p` hai, `next` router number ya text `"here"`. `address` bhi poora number hai. `[router, result]` return karo: jis router par packet khatam hua, aur teeno me se ek text.

Function ke aas paas ka program input padhta hai, addresses ko numbers mein badalta hai aur print karta hai.
