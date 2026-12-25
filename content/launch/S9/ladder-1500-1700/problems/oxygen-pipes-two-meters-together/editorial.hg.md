## Samasya

**Wo groups gino jinke meters kabhi saare target tak nahi pahunch sakte.**

```text
Input         Output
6 5           0
0 0 0 0 0 0
3 3 0 1 1 0
1 2
2 3
4 5
5 6
6 4
```

Group 1-2-3 me rang +, -, + hain aur differences 3, 3, 0 se 3 - 3 + 0 = 0 banta hai, to ye theek hai. Group 4-5-6 triangle hai jiska total 2 even hai, to ye bhi theek hai. Isliye 0 groups stuck hain.

## Samasya samjho

- Ek operation do padosi meters ko barabar badalta hai.
- Groups ek doosre par asar nahi karte.
- Bina pipe wala ward pehle se sahi hona chahiye.

> **Note:** Sirf differences b - a matter karte hain.

## Hal tak pahuncho

### Example 1: ek line aur ek triangle

Line 1-2 par differences 2 aur 0 ka total even hai, phir bhi har operation dono ko barabar badalta hai, to unka farak 2 hi rehta hai. Differences 2, 0, 0 wale triangle par teen pipes par +1, -1, +1 karo aur sirf ward 1, 2 se badh jaata hai.

**Kyun ye example?** Isse dikhta hai ki odd cycle badlaav ko ghuma sakta hai aur line nahi.

### Brute force

Group ki har do-rang colouring try karo aur sums check karo. Isme 2 ki power group size lagta hai.

### Optimal

Group ko + aur - se aise rango ki har pipe alag rang jode, agar ho sake. Ek operation ek + ward aur ek - ward me 1 jodta hai, to + wale differences ka sum minus - wala sum kabhi nahi badalta: wo 0 hona chahiye, aur itna kaafi hai. Odd cycle ho to akele ek ward ko 2 se badal sakte hain, to sirf total ki parity matter karti hai.

## Code likho

Input padho, `stuckGroups` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:oxygen-pipes-two-meters-togeth-run]]

Time complexity O(n + m) hai aur extra space O(n + m) hai.

Aam galti: sirf total even hona check karna, ya sums 32 bits me rakhna.

**Wo cheez dhoondho jo har operation same rakhta hai, phir check karo ki wo kaafi hai.**
