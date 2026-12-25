## Samasya

**Kam se kam swaps me ek round banao aur sabse chhota aisa chart print karo.**

```text
Input       Output
5           2 3 4 5 1
2 1 3 4 5
```

Rounds `{1,2}`, `{3}`, `{4}`, `{5}` hain. Shelf 1 par 2 rehta hai. Shelf 2 apne round ki aakhri khuli shelf hai, to use doosra number lena hi hai, aur 3 sabse chhota hai. Shelves 3 aur 4 par bhi yahi hota hai.

## Samasya samjho

- Do entries ka swap do rounds jodta hai ya ek ko kaatta hai.
- `c` rounds ke liye `c - 1` swaps chahiye, to har swap ko jodna hai.
- Lexicographic order pehle shelf 1 dekhta hai.

> **Note:** Shelf tay ho gayi to baad ke swaps use nahi badal sakte.

## Hal tak pahuncho

### Example 1: shuru me hi behtar karne wala swap

Chart 3 4 1 2 me rounds `{1,3}` aur `{2,4}` hain, to ek swap. Shelf 1 par doosre round ka number 2, 3 se chhota hai, to abhi swap karo: 2 4 1 3. Ye ek round hai, aur kuch nahi chahiye.

**Kyun ye example?** Yahan swap majboori nahi hai, phir bhi ise lene se pehli hi entry chhoti ho jaati hai.

### Brute force

`c - 1` jodne wale swaps se banne wale saare charts banao aur sabse chhota chuno. Lagbhag 7 shelves ke baad charts bahut ho jaate hain.

### Optimal

Shelf 1 se `n` tak chalo. Shelf `i` par swap `p[i]` ko doosre round ki baad wali shelf se badalta hai, aur jodne ki wajah se swaps ki ginti sahi rehti hai. Sab judne tak har round me ek khuli shelf honi chahiye. To agar `i` apne round ki aakhri khuli shelf hai aur doosre rounds bache hain, swap majboori hai. Warna tabhi swap karo jab `p[i]` chhota ho. Dono haal me best number doosre round ka sabse chhota unused number hai. Round ke unused numbers wahi hain jo uski khuli shelves par hain. Union-find rounds rakhta hai, aur numbers par segment tree yaad rakhta hai ki kisi range me ek round hai ya kai, to search apne round wali ranges chhod deta hai.

## Code likho

Input padho, `oneRound` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:one-round-smallest-chart-run]]

Time complexity O(n log n) hai aur extra space O(n) hai.

Aam galti: sirf majboori me swap karna, ya sabse chhote number ki jagah agli shelf chunna.

**Positions baayein se tay karo, aur har hisse ke liye baaki se judne ka raasta khula rakho.**
