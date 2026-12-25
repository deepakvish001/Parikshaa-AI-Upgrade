## Samasya

**Wo sabse bada G batao jo kam se kam n - 1 posts ki har doori ko divide kare.**

```text
Input           Output
5               12
29 5 41 32 17
```

Sorted posts 5, 17, 29, 32, 41 hain. 32 ke bina gaps 12, 12, 12 hain, to G = 12.

## Samasya samjho

- `x[i]` ek post ki position hai, kisi bhi order me.
- Saari dooriyan G se divide hona aur saare padosi gaps G se divide hona ek hi baat hai.
- Ek post ko chhod sakte ho.

> **Note:** 3 posts par jawab bas do sabse door posts ki doori hai.

## Hal tak pahuncho

### Example 1: pehla post galat hai

Posts 2, 9, 19, 29 lo. Sab rakhne par gcd(7, 10, 10) = 1. 2 hatane par gaps 10 aur 10, to G = 10. 19 hatane par gaps 7 aur 20, to G = 1. Jawab 10.

**Kyun ye example?** Galat post ek end par hai, jahan koi bridge gap nahi hota.

### Brute force

Har post hatao aur baaki par naya gcd lo. Ye n · n = 10^10 steps hain.

### Optimal

Posts sort karo. Sorted set ka sabse bada G uske padosi gaps ka gcd hai. Post i hatane par uske dono taraf ke gaps jaate hain aur ek gap aata hai, `a[i+1] - a[i-1]`. To har post ke left wale gaps aur right wale gaps ka gcd rakho. Har i ke liye teen numbers jodo, bas itna extra kaam. Pehle aur aakhri post ka koi bridge nahi. Sabse bada result lo.

## Code likho

Input padho, `largestGap` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:one-misplaced-track-marker-run]]

Time complexity O(n log n + n log X) hai aur extra space O(n) hai.

Aam galti: bridge gap bhool jaana. Tab aisa G milta hai jo dono taraf ke beech common nahi.

**gcd se ek element hatana ho to prefix aur suffix rakho.**
