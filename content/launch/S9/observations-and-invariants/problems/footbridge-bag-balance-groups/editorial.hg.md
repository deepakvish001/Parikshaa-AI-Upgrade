## Samasya

**Wo connected groups gino jinke saare balance kabhi zero nahi ho sakte.**

```text
Input       Output
5 4         1
1 1 0 2 3
1 2
2 3
1 3
4 5
```

Triangle 1, 2, 3 ka total 2 hai aur usme odd loop hai, to wo saaf ho sakta hai. Jodi 4, 5 ke balance 2 aur 3 hain, aur har move unka farak bachata hai. To jawab 1 hai.

## Samasya samjho

- Ek move ek bridge ke dono siron ko same 1 se badalta hai.
- Groups ek doosre par asar nahi daalte.
- Balance beech me kisi bhi value se guzar sakte hain.

> **Note:** Lambi chain par sum 30000 guna 10^9 tak ja sakta hai, to 64-bit integers lo.

## Hal tak pahuncho

### Example 1: ek square aur ek triangle

Platforms 1, 2, 3, 4 ka square jinke balance 1, 0, 1, 0 hain, do rang leta hai: kone 1 aur 3 banaam 2 aur 4. Sum 2 aur 0 hain, alag, to wo atka hai. Balance 1, 0, 1 wale triangle ka total 2 even hai, to wo saaf ho sakta hai.

**Kyun ye example?** Dono ka total 2 hai, phir bhi sirf ek saaf hota hai.

### Brute force

Har bridge ko do ones wala vector maano aur poore numbers wala elimination karke dekho balance combination hai ya nahi. Ye cubic hai aur 30000 platforms ke liye bekaar.

### Optimal

Har group ko do rang se rango. Agar har bridge dono rang jodta hai to move dono rang ke sum me same jodta hai, to unka farak nahi badalta aur 0 hona chahiye. Ye kaafi bhi hai: spanning tree par leaves se shuru karke har platform ka balance aage dhakelo. Group me odd loop ho to sirf total ki parity bachti hai, aur loop ghoom kar ek platform par 2 bags aa jaate hain, to even total kaafi hai.

## Code likho

Input padho, `stuckGroups` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:footbridge-bag-balance-groups-run]]

Time complexity O(n + m) hai aur extra space O(n + m) hai.

Aam galti: poore junction ko ek total se jaanchna, ya sirf parity dekhna.

**Graph par pehle pucho ki kya wo do rangon se rang sakta hai.**
