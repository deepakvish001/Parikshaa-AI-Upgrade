## Samasya

**Kam se kam kitne dots jodein ki koi vertical line rangoli ka mirror ban jaaye.**

```text
Input   Output
5       2
1 1
5 1
3 4
2 2
7 2
```

Sample 1 me line x = 3 (1,1) ko (5,1) se milati hai, aur (3,4) us line par hai. (2,2) aur (7,2) ka image nahi hai, to 2 dots jodne padte hain.

## Samasya samjho

- Mirror line `s = 2c` se tay hoti hai, jo ek poora number hai.
- Dot `(x, y)` khush tab hai jab `(s - x, y)` bhi dot ho.
- Har naakhush dot ko theek ek naya dot chahiye, aur do naakhush dots use share nahi karte.

> **Note:** Yaani ek line ka kharch n minus khush dots hai. Bas wo line dhundni hai jiske khush dots sabse zyada hon.

## Hal tak pahuncho

### Example 1: teen dots ki ek row aur ek akela dot

Dots (0,0), (2,0), (6,0) aur (9,9) lo. Row 0 ke ordered pairs ke sum 0, 2, 6, 2, 4, 8, 6, 8, 12 hain. Row 9 me dot ka khud se pair 18 deta hai. Sum 2, 6 aur 8 do do baar aate hain, isse zyada koi nahi. To do dots khush hain aur 4 - 2 = 2 dots jodne hain.

**Kyun ye example?** Kai lines barabar best hain, aur unme se koi picture ke beech me nahi hai. Sabse left aur sabse right dot se andaaza lagane par ye chhoot jaati hain.

### Brute force

Row ke har pair ki line try karo aur har dot ka image list me dhundo. Ek row me 1500 dots ho to ye arbon steps hain.

### Optimal

x wala dot sum s ke liye khush tabhi hai jab uski row me s - x par koi dot ho. Points alag hain, to aisa partner zyada se zyada ek hai. Isliye ek row me sum s wale ordered pairs ki ginti hi khush dots ki ginti hai. Dot ka khud se pair bhi lo: wo line par pada dot hai. Ye saare sum jama karo, zyada se zyada n squared, aur sabse zyada aane wala sum lo.

## Code likho

Input padho, `dotsToAdd` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:sports-day-rangoli-mirror-dots-run]]

Time complexity O(n^2 log n) hai aur extra space O(n^2) hai.

Aam galti: sirf do alag dots ke pair banana. Tab mirror par pada dot bina partner ka lagta hai aur jawab bada aata hai.

**Mirror dhundne ke liye har pair ko us line ko vote dene do jo use mila de.**
