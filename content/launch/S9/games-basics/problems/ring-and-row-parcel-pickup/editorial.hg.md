## Samasya

**Parcels ki row ya ring par batao kaunsa courier jeetta hai.**

```text
Input      Output
4          First
8 3 row    Second
8 3 ring   Second
4 1 row    First
3 5 ring
```

8 ki row beech ke do parcels hatane se do barabar hisson me bant jaati hai, to shuru karne wala jeetta hai. Ring par ye katauti doosra courier karta hai.

## Samasya samjho

- Sirf padosi parcels saath uth sakte hain, aur gap kabhi band nahi hote.
- Do alag barabar groups sheeshe jaise chalte hain.
- `k = 1` me koi choice hi nahi bachti.

> **Note:** Chhote racks par brute force wahi table deta hai; mirror wala idea use samjhata hai.

## Hal tak pahuncho

### Example 1: 9 ki row

9 ki row aur k = 3 me shuru karne wala slot 5 uthata hai. Slots 1 se 4 aur 6 se 9 bachte hain. Agar doosra slots 2 aur 3 uthaye, to pehla slots 7 aur 8 uthata hai. Uske paas hamesha jawab hai, to aakhri parcel usi ko milta hai.

**Kyun ye example?** Isse wo jawab dikhta hai jo doosri taraf se chaal copy karta hai.

### Brute force

Bache parcels ke set ko bitmask maano aur har block try karo. Ye lagbhag 20 parcels tak hi chalta hai, aur yahan n 10^18 tak hai.

### Optimal

`k = 1` ho to theek n baariyan hoti hain, to odd n par shuru karne wala jeetta hai. `k ≥ 2` ho to row me wo beech ke 1 ya 2 parcels, n ke odd-even ke hisab se, hatata hai aur do barabar hisse mirror karne ko chhodta hai. Ring par `n ≤ k` ho to wo turant jeetta hai. Warna uski baari ek seedhi line chhodti hai, aur doosra courier wahi beech wali katauti karta hai.

## Code likho

Input padho, `pickWinner` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:ring-and-row-parcel-pickup-run]]

Time complexity O(1) per rack hai aur extra space O(1) hai.

Aam galti: ek dher wala niyam `n % (k + 1)` lagana, ya `k = 1` wala case bhoolna.

**Board ko do barabar hisson me baanto, aur doosre player ko copy karo.**
