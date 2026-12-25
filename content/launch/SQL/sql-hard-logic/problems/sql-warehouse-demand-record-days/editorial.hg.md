## Samasya

**Woh din dhundho jab item ki demand ne pehle ki har demand ko peechhe chhoda, aur batao kaunsa record toota.**

## Samasya samjho

Pick din nahi hota, isliye pehle din ke hisaab se jodo. Jis din har scan fail hua, us din koi number hi nahi, aur woh zero nahi hota.

> **Note:** Sirf NULLs ka `SUM` NULL hota hai. Use 0 banana ek din gadhna hai.

## Hal tak pahuncho

**Kyun ye example?** BOLT 12 tak pahunchne se pehle 8 aur 7 par girta hai. 12 ko record 10 se compare karna hai, kal ke 7 se nahi.

Self join har din ke liye poochhta hai, "kya koi pehle din utna ya zyada tha?". Ek item ke saal bhar ke din matlab hazaaron comparisons. Par ateet mein se sirf ek number matter karta hai, uska maximum, aur window use aage le ja sakta hai.

Frame aaj se ek row pehle rukna chahiye. Aaj shaamil hua to naya record aur barabar record ek jaise dikhte hain.

## Code likho

`daily` din banata hai, `marked` har din se pehle ki best demand jodta hai, `records` filter karta hai. Uske baad hi `LAG` chalta hai, taaki "pichhli row" ka matlab pichhla record ho.

[[code-tabs]]

`LAG` filter se pehle nahi lag sakta, warna woh phir kal wale din ko dikhayega.

## Jaancho aur seekho

Ek din ki do shifts, barabar record, poora NULL pehla din, returns se negative demand, aur leap day paar karti dates test karo.

**Time complexity:** grouping aur do window sorts, `O(n log n)`; self join item ke `d` dinon par `O(d²)` hai.

**"Pehle ki har cheez se compare" aam taur par running MAX, MIN ya SUM hota hai, join nahi.**
