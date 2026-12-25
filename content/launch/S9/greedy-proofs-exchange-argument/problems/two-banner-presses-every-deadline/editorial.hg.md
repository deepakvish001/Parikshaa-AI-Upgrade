## Samasya

**Har banner ko ek press do taaki sab time par hon aur bill sabse kam ho.**

```text
Input      Output
4          7
2 2 1 10
2 4 1 10
3 5 8 3
1 7 2 6
```

Banner 1 aur 2 press A par sasta hain aur wahan fit hain. Banner 3 press B par sasta hai.

## Samasya samjho

- Banner dono press par utne hi minute leta hai, sirf daam alag hai.
- Press ko kabhi rukne ki zaroorat nahi.
- `-1` ka matlab best batwara bhi koi deadline chookta hai.

> **Note:** `d` zyada se zyada 10^4 hai, isliye minutes par table chhoti rehti hai.

## Hal tak pahuncho

### Example 1: sasta press jo bhar jaata hai

(t, d) me banners (2, 2), (2, 4) aur (2, 4) lo, sab A par saste. A pehle do le sakta hai, 2 aur 4 par khatam. Teesra B par jaata hai, 2 par khatam. A ka daam 1 aur B ka 5 ho to bill 7 hai.

**Kyun ye example?** Sasta chunaav hamesha mumkin nahi hota.

### Brute force

Press chunne ke saare 2^n tareeke aazmao. 300 banners par ye namumkin hai.

### Optimal

Pehle maan lo kis press ko kaun se banners mile. Agar us par do padosi deadline ke kram me nahi hain, to unhe swap karne se koi banner late nahi hota, to deadline ka kram sabse safe hai. Isliye saare banners `d` se sorted process karo, dono press isi kram par chalte hain. Pehle k banners ke baad dono load ka jod unka total hai, to sirf press A ka load anjaan hai. Har load ka sabse kam bill rakho, aur agle banner ke liye deadline ijazat de to dono press aazmao. Ye `n` guna `D` steps hai.

## Code likho

Input padho, `leastBill` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:two-banner-presses-every-deadl-run]]

Time complexity O(n · D), D is the largest deadline hai aur extra space O(D) hai.

Aam galti: har banner ko greedy se sasta press dena.

**Exchange argument kram tay karta hai; table ko sirf chunna hota hai.**
