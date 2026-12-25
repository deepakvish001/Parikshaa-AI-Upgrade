## Samasya

**Wo station pairs gino jinka ring par chhota raasta theek d metre hai.**

```text
Input     Output
4 5       1
3 2 6 4
```

Positions 0, 3, 5 aur 11 hain, aur ring 15 lamba hai. 0 aur 5 wale stations ek taraf 5 aur doosri taraf 10 door hain, to wo gine jaate hain. Koi aur pair nahi.

## Samasya samjho

- Station ki position us se pehle wale gaps ka sum hai.
- Do stations ke beech do raaste hain, aur dono ka jod ring ki lambai hai.
- Ride dono me se chhota wala hai.

> **Note:** Ride kabhi ring ke aadhe se lambi nahi ho sakti.

## Hal tak pahuncho

### Example 1: aamne saamne wale stations

4 stations lo jinke saare gaps 1 hain aur d 2 hai. Har station ko 2 aage wala milta hai, to 4 finds hue. Lekin 1 ko 3 milta hai aur 3 ko 1. To pairs sirf 2 hain.

**Kyun ye example?** Yahan d theek aadha ring hai, yahi ek case hai jisme pair dono siron se dikhta hai.

### Brute force

Stations ka har pair check karke naapo. 100000 stations par ye karib 5 billion pairs hain.

### Optimal

Saari positions set me daalo. Ride d wale pair ka ek sira aisa hai jahan se doosra d metre aage hai. To har position p ke liye dekho ki (p + d) modulo ring lambai koi position hai ya nahi. 2d ring se bada ho to koi ride d nahi ho sakti, 0 print karo. 2d barabar ho to pair ke dono sire ek doosre ko dhoondhte hain, to count aadha karo.

## Code likho

Input padho, `exactRidePairs` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:ring-railway-station-pairs-exa-run]]

Time complexity O(n) hai aur extra space O(n) hai.

Aam galti: ye bhoolna ki doosra raasta chhota ho sakta hai, ya aamne saamne wale pairs do baar ginna.

**Circle par sirf ek direction me dekho aur aadhe raaste wali doori ko alag sambhalo.**
