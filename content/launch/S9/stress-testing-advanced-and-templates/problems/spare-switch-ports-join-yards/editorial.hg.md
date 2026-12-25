## Samasya

**Port ki limit me naye tracks se junctions ke groups jodo aur kam se kam groups batao.**

```text
Input         Output
6 2           2
1 0 1 0 2 0
1 2
3 4
```

Port wale teen groups hain, kul 4 ports, to do merge ho sakte hain. Chaar groups me se do merge ghata kar 2 bachte hain.

## Samasya samjho

- Group ke andar wala track kuch nahi badalta, isliye sirf groups ke beech ke tracks maayne rakhte hain.
- Group ek unit ki tarah hai jiske paas uske ports ka sum hai.
- 0 sum wala group kabhi nahi jud sakta.

> **Note:** Dono limits maayne rakhti hain: hissa lene wale groups ki ginti aur ports ki ginti.

## Hal tak pahuncho

### Example 1: ports kam pad jaana

2, 1, 1, 1, 1 ports wale 5 akele junctions lo. p = 5 aur S = 6, to min(4, 3) = 3 merge aur 2 groups bachte hain. Ports 1, 1, 1, 1, 1 hon to sirf 2 merge, 3 bachte hain.

**Kyun ye example?** Ek extra port se jawab badal jaata hai, jo p - 1 wala formula nahi dekh sakta.

### Brute force

Do groups ke beech har naya track aazmao aur dohrao. Chhah junctions tak chalta hai, random generator ke saath stress test ka sahi saathi.

### Optimal

Union-find se groups banao. Har root par ports jodo. p port wale roots ki ginti aur S unka total. Har merge 2 ports leta hai, aur p groups jodne me zyada se zyada p - 1 merge hain. Dono mil jaate hain: hamesha sabse zyada port wale group ko kam port wale se jodo, taaki bada group zinda rahe.

## Code likho

Input padho, `fewestGroups` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:spare-switch-ports-join-yards-run]]

Time complexity O((n + m) α(n)) hai aur extra space O(n) hai.

Aam galti: port wale groups ke bajaye saare groups ki ginti lena.

**Degree budget me forest do cheezon se bandha hai: nodes se aur kul budget ke aadhe se.**
