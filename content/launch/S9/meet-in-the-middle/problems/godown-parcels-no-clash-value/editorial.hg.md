## Samasya

**Bina takraane wale jode ka sabse bada keemat wala set, aur aise sets ki ginti batao.**

```text
Input     Output
4 3       7 2
3 5 4 2
1 2
2 3
3 4
```

Parcels 1 aur 3 se 7 milta hai, aur 2 aur 4 se bhi. Koi aur clash-free set 7 ka nahi hai.

## Samasya samjho

- Set tabhi allowed hai jab list ka koi joda uske andar na ho.
- Keemat positive hai, isliye best set me aur parcel joda nahi ja sakta.
- Keemat aur sets ki ginti dono chahiye.

> **Note:** Truck par size ki koi limit nahi, sirf clashes hain.

## Hal tak pahuncho

### Example 1: teen parcels ki table

Doosre aadhe me parcels A, B, C lo jinki keemat 2, 3, 2 hai, aur A, B se takraata hai. Sirf A wale mask ka best 2 hai, 1 tareeke se. A aur B ka 3 hai, 1 tareeke se. Teeno ke liye ya to C chhodo aur 3 lo, ya C lo aur A-B ka best jodo, jo 5 deta hai, 1 tareeke se: B aur C. Agar A ki keemat 3 hoti, to A-C aur B-C dono 5 dete, aur ginti 2 hoti.

**Kyun ye example?** Isse dikhta hai ki mask ki ginti best keemat dene wale chhote masks se judti hai.

### Brute force

Saare clash-free sets dekho. Kam clashes ho to wo billions me hote hain.

### Optimal

Parcels ko 18-18 ke do aadhon me baanto. Pehle aadhe ka clash-free set doosre aadhe ke allowed parcels ka ek mask chhodta hai. To har mask ke liye uske andar ki best clash-free keemat aur ginti chahiye. Mask ka sabse bada parcel lo: ya to chhodo, yaani uske bina wala mask, ya lo, yaani uske aur uske dushmanon ke bina wala mask. Dono chhote masks hain, to ek pass me table bhar jaati hai. Dono barabar keemat dein to ginti jodo. Phir pehle aadhe ka har clash-free set try karo, table ki value jodo, aur best totals ki ginti jodo.

## Code likho

Input padho, `bestTruck` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:godown-parcels-no-clash-value-run]]

Time complexity O(2^(n/2)) hai aur extra space O(2^(n/2)) hai.

Aam galti: Tie par sirf ek ginti rakhna, ya clash ko sirf ek direction me store karna.

**Jab ek aadha doosre par sirf rok lagata hai, to us rok ko mask banao aur har jawab pehle se taiyaar rakho.**
