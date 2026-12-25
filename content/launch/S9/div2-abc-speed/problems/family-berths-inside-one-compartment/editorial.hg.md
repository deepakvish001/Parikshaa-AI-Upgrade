## Samasya

**Ek compartment ke andar k khaali berths wale group gino, aur pehla aisa group batao.**

```text
Input       Output
9 4 3       1 2
X....X...
```

Compartments hain berths 1 se 4, 5 se 8 aur 9. Pehle me sirf berths 2 se 4 teen khaali berths hain. Doosre me berth 6 booked hai, aur berths 7 aur 8 sirf do hain. To ek hi choice hai.

## Samasya samjho

- `chart` me har berth ka ek letter hai, `.` khaali aur `X` booked.
- Choices ke berths common ho sakte hain; unki pehchaan pehla berth hai.
- Koi choice ek compartment se agle me nahi jaati.

> **Note:** 0 se ginne par berth `i` naya compartment tab shuru karta hai jab `i % c` `0` ho.

## Hal tak pahuncho

### Example 1: overlapping choices

5 khaali berths ka ek compartment aur 3 ki family lo. Choices berths 1, 2 aur 3 se shuru hoti hain. To jawab 3 choices, pehla berth 1.

**Kyun ye example?** Isse dikhta hai ki groups ek doosre par chadhte hain, isliye ek milne ke baad ginti naye sire se shuru nahi karni.

### Brute force

Har pehle berth ke liye saare `k` berths dekho. `n` aur `k` bade ho to ye arabon checks hain.

### Optimal

`run` rakho: apne compartment ke andar, current berth par khatam hone wale lagataar khaali berths. Compartment shuru hote hi 0 karo. Phir khaali berth par 1 jodo, booked par 0 karo. Jab bhi `run >= k` ho, ek choice yahan khatam hoti hai: use gino, aur pehli ho to uska pehla berth `i - k + 2` hai.

## Code likho

Input padho, `familySpots` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:family-berths-inside-one-compa-run]]

Time complexity O(n) hai aur extra space O(n) hai.

Aam galti: compartment ki deewar par reset bhool jaana, ya har choice ke baad run khaali kar dena.

**Jo run apni had jaanta hai, wo ek pass me saari windows gin leta hai.**
