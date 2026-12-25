## Samasya

**Do squads ko baari-baari aise lagao ki finishing minutes ka jod sabse chhota ho.**

```text
Input   Output
2 2     43
1 20
3 4
```

Sample 1 me squads barabar hain aur runners ka total chhota hai, to runner pehle aata hai.

## Samasya samjho

- Squads baari-baari hi aayenge.
- Pehle wale athletes ka samay har baad wale finishing minute me judta hai.
- Do ya zyada ke fark wale squads baari-baari nahi aa sakte.

> **Note:** Jagah k par rakha samay ek baar apne liye aur ek baar baad ke har athlete ke liye gina jaata hai.

## Hal tak pahuncho

### Example 1: do banaam do

Wrestlers 2 aur 9, runners 4 aur 5 lo. Wrestlers ka total 11 aur runners ka 9, to runner pehle: 4, 2, 5, 9. Finishing minutes 4, 6, 11, 20, jod 41. Wrestler se shuru karo to 2, 6, 15, 20, jod 43.

**Kyun ye example?** Sabse tez athlete wrestler hai, phir bhi runner pehle aata hai.

### Brute force

Saare athletes ka har order try karo. Das ke baad ye namumkin hai.

### Optimal

Squad ke andar chhote samay pehle, warna swap se fayda hota hai. Ek athlete zyada ho to wo squad pehle. Barabar ho to baariyon ko jodon me dekho. Squad ko doosri se pehli jagah par laane se har jode me ek kadam badalta hai, to dono orders ka fark squads ke totals ka fark hai.

## Code likho

Input padho, `totalFinish` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:physio-line-takes-turns-run]]

Time complexity O((n+m) log(n+m)) hai aur extra space O(n+m) hai.

Aam galti: sirf sabse tez athlete dekhkar tay karna ki pehle kaun.

**Greedy choice ko dono orders ghata kar jaancho.**
