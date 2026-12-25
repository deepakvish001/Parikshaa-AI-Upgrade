## Samasya

**Buttons dabane se codes ki kitni rows ban sakti hain, gino.**

```text
Input        Output
5            24
1 2 4 8 16
```

Pehle 1, 2, 3 aur 4 lockers ka XOR 1, 3, 7 aur 15 hai. Press is list ke do padosiyon ko swap karta hai, to saare 24 orders aate hain. Paanchon lockers ka XOR kabhi nahi badalta. To 24 rows hain.

## Samasya samjho

- Press sirf chune hue locker ke padosiyon ko badalta hai.
- Pehle aur aakhri locker ka button nahi hai.
- Ginti bahut badi hoti hai, isliye modulo 1000000007 li jaati hai.

> **Note:** Row aur uske running XORs ki list me ek hi jaankari hai, to ek ko ginna doosre ko ginna hai.

## Hal tak pahuncho

### Example 1: repeat wale paanch lockers

2 0 1 3 6 lo. Running XOR 2, 2, 3, 0, 6 hain. Aakhri wala 6 wahi rehta hai. List 2, 2, 3, 0 ke 4! / 2! = 12 orders hain, to 12 rows mil sakti hain.

**Kyun ye example?** Isme repeat running XOR bhi hai aur zero bhi, yahi do jagah ginti bigadti hai.

### Brute force

Ab tak mili har row par har button dabao. Rows ki ginti factorial jaisi badhti hai.

### Optimal

p[i] ko pehle i lockers ka XOR maano. Locker i ka press a[i] ko a[i-1] aur a[i+1] me jodta hai. Tab p[i-1], p[i] ban jaata hai, p[i] purana p[i-1] ban jaata hai, aur p[i+1] nahi badalta. Yaani press sirf padosi p[i-1] aur p[i] ka swap hai. Padosi swaps se p[1..n-1] ka har order banta hai, aur p[n] wahi rehta hai. Orders gino: (n-1)! ko har k baar aane wali value ke k! se divide karo.

## Code likho

Input padho, `countRows` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:cloakroom-lockers-xor-neighbou-run]]

Time complexity O(n log n) hai aur extra space O(n) hai.

Aam galti: p[n] ko list me lena, ya repeat values bhool jaana.

**Jab move uljha lage, wo numbers dhoondho jin par wo bas ek swap hai.**
