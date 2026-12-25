## Samasya

**Saare crates kam se kam thelon me le jao, ek thele par do tak, aur do sealed kabhi saath nahi.**

```text
Input         Output
6 10          4
4 8 4 2 6 4
1 0 1 0 0 1
```

8 ke saath normal 2. 6 ke saath ek sealed 4. Baaki do sealed 4 aapas me pair nahi ho sakte, to 4 thele.

## Samasya samjho

- `w[i]` weight hai aur `sealed[i]` chemicals batata hai.
- Thele par ek ya do crates.
- Jawab n me se pairs ki ginti ghatane par milta hai.

> **Note:** Do sealed crates kabhi pair nahi, chahe halke hon.

## Hal tak pahuncho

### Example 1: partner ka chunaav

W = 10, crates 7 normal, 3 normal, 3 sealed, 6 normal. 7 sealed 3 leta hai. 6 normal 3 leta hai, to 2 thele. 7 normal 3 leta to 6 aur sealed 3 bhi pair ho jaate. Par 6 sealed hota to nahi.

**Kyun ye example?** Isse dikhta hai ki sealed crate ko rakhna mushkil hai, to use pehle use karo.

### Brute force

Crates ke sets par table bana kar pairs ke saare tareeke try karo. Ye sirf 20 crates ke aas paas chalta hai.

### Optimal

Dono kism alag sort karo. Sabse bhaari bacha crate x lo. Jo crate x ke saath fit hai uska weight zyada se zyada W - x hai, to wo kisi bhi doosre crate ke saath bhi fit hai, kyunki koi x se bhaari nahi. To weight ke hisaab se saare fit partners barabar hain, sirf kism matter karti hai. Sealed x sirf normal le sakta hai. Normal x pehle sealed le, kyunki sealed crates ke partners kam hote hain. Chuni hui kism ka sabse halka lo, koi fit hoga to wo zaroor hoga. Koi fit na ho to x akela.

## Code likho

Input padho, `fewestCarts` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:two-crates-a-cart-sealed-apart-run]]

Time complexity O(n log n) hai aur extra space O(n) hai.

Aam galti: saare weights par aam two pointers lagana aur seal bhool jaana.

**Jab saare partners barabar fit hon, to sabse nakhre wala pehle kharch karo.**
