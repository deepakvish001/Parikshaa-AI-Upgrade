## Samasya

**Batao kaun lamba hai, √a aur √b ki do daudein ya √c ki ek daud.**

```text
Input     Output
4         SAME
9 16 49   ONE
1 1 5     ONE
3 12 28   TWO
2 3 9
```

Sample 1 me pehla din exact hai, 3 + 4 = 7. Baaki dino me fark saaf hai.

## Samasya samjho

- Sirf lambaiyon ke squares diye hain.
- `SAME` ka matlab bilkul barabar, lagbhag barabar nahi.
- Teeno numbers triangle banayein ye zaroori nahi.

> **Note:** Double lagbhag 16 digits rakhta hai. 63000 ke aas-paas ki do lambaiyon ka fark sirf 20ve digit me ho sakta hai.

## Hal tak pahuncho

### Example 1: legs 2 aur 8

a = 2, b = 8, c = 17 lo. Yahan k = 7. Phir 4ab = 64 aur k ka square 49. 64 bada hai, to do daudein ek daud se lambi hain.

**Kyun ye example?** Roots poore nahi hain, phir bhi compare sirf poore numbers se hota hai.

### Brute force

Roots bahut saare digits tak nikaalo. Chalta hai, par jo kaam kuch multiplications se ho jaata hai uske liye bade decimals chahiye.

### Optimal

Dono sides positive hain, to square karne se order nahi badalta. Isse ab ke root ka 2 guna banaam k = c - a - b bachta hai. Negative k turant chhota hai. Warna phir square karo aur 4ab ko k ke square se compare karo. Values 1.6 guna 10^19 tak jaati hain, to unsigned 64-bit ya big integer lo.

## Code likho

Input padho, `longerPath` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:two-leg-shuttle-or-straight-sp-run]]

Time complexity O(q) hai aur extra space O(1) hai.

Aam galti: ek side negative hone par bhi square kar dena.

**Root hatane ke liye square karo, aur pehle signs dekho.**
