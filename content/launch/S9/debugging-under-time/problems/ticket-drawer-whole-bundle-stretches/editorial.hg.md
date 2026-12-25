## Samasya

**Kam se kam L entries wale aur m se divisible sum wale stretches gino.**

```text
Input        Output
5 2 5        2
3 4 -2 5 1
```

Prefix sums 0, 3, 7, 5, 10, 11 hain, 5 ke remainders 0, 3, 2, 0, 0, 1. 2 ya zyada doori par same remainder positions 0 aur 3, aur 0 aur 4 par hain. To jawab 2 hai.

## Samasya samjho

- Stretch matlab lagataar entries.
- Sums negative ho sakte hain, aur `m` ka negative multiple bhi ginta hai.
- Count karib 1.25·10^9 tak aur sums 5·10^13 tak ja sakte hain.

> **Note:** Entry `i+1` se `j` tak ka sum `prefix[j] - prefix[i]` hai.

## Hal tak pahuncho

### Example 1: refunds aur minimum length

`L = 2`, `m = 4` aur entries -1, 5, -4 lo. Prefixes 0, -1, 4, 0 hain, to remainders 0, 3, 0, 0. Right end 2 par prefix 0 daalo: remainder 0 ek baar match hota hai. Right end 3 par prefix 1 (remainder 3) daalo: remainder 0 ab bhi ek baar match. Jawab 2 hai.

**Kyun ye example?** Yahan ek prefix negative hai, aur doori 1 wala pair nahi ginna.

### Brute force

Har start se har stretch ka sum nikalo. 50000 entries me ye ek billion se zyada additions hain.

### Optimal

Do prefixes pasand wala stretch dete hain jab unka remainder same ho aur wo kam se kam `L` door hon. Right end `j` ko `L` se chalao. Pehle prefix `j - L` ka remainder map me daalo, phir prefix `j` ke remainder ka count jodo.

## Code likho

Input padho, `bundleStretches` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:ticket-drawer-whole-bundle-str-run]]

Time complexity O(n) hai aur extra space O(n) hai.

Aam galti: `%` se negative numbers aane dena, ya current prefix jaldi daal dena, jisse `L` se chhote stretches gin jaate hain.

**Minimum length ka matlab bas itna hai ki prefix map me der se aata hai.**
