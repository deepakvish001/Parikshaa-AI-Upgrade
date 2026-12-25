## Samasya

**Wo houses dhundho jinke medal teen ya zyada alag events me hain, aur har ek ke events aur medals dikhao.**

Pehle sample me sirf Ganga qualify karta hai: 100m, Long jump aur Relay. Kaveri ke do medal hain, par dono 100m me.

## Samasya samjho

Har house ke do alag numbers hain: uski kitni **medal rows** hain aur wo rows kitne **events** ki hain.

> **Note:** `position <= 3` NULL ke liye true nahi hota, isliye disqualified students bina alag test ke hat jate hain.

## Hal tak pahuncho

Aisa house lo jiske paas sirf relay ke chaar medal hain. **Kyun ye example?** `COUNT(*)` 4 bolta hai aur trophy de deta. `COUNT(DISTINCT event)` 1 bolta hai.

Ab ek student lo jo teen events me jeetta hai. **Kyun ye example?** Ye ginta hai, kyunki rule events ka hai, students ka nahi.

Isliye `WHERE` se rows filter karo, `house` par group karo, aur `HAVING` me `COUNT(DISTINCT event)` test karo.

## Code likho

Ek hi query dono counts le sakti hai: `medal_events` ke liye `COUNT(DISTINCT event)` aur `medals` ke liye `COUNT(*)`. Dusra tab pehle har (house, event) ki ek row banata hai aur phir un rows ko ginta hai.

[[code-tabs]]

## Jaancho aur seekho

Pehle sample par medal rows me Ganga ke 3 events, Kaveri ka 1 aur Narmada ka 1 hai, isliye `HAVING` sirf Ganga ko 3 medals ke saath rakhta hai.

**Time complexity:** ek scan, phir repeat hatane ke liye house aur event par sort, `O(n log n)`. `(house, event)` par index dono steps me madad karta hai.

**Common mistakes:** `HAVING` me `COUNT(*)`, position filter bhoolna, aur distinct students ginna.
