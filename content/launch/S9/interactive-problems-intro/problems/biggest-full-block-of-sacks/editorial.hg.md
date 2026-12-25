## Samasya

**`R + C` sawaalon me boriyon ki seedhi ke neeche-baayen kone se sabse bada bhara block dhoondho.**

```text
Input       Output
5 6         12 3
6 4 4 1 0
```

Row lambaiyan 6, 4, 4, 1, 0 hain. Rows guna lambai 6, 8, 12, 4, 0 deta hai, to best 3 rows ke saath 12 hai.

## Samasya samjho

- Ek sawaal sirf ek jagah ke baare me batata hai.
- `k` rows ka block utna hi chauda ho sakta hai jitni row `k`.
- Limit sides ka jod hai, guna nahi.

> **Note:** Size `10^10` tak ja sakta hai, jo 32 bits se zyada hai.

## Hal tak pahuncho

### Example 1: chaar rows wala dher

4 rows, 5 columns, lambaiyan 5, 3, 3, 1 lo. Row 1: column 5 bhara hai, size 5. Row 2: columns 5 aur 4 khaali hain, column 3 bhara hai, size 6. Row 3: column 3 turant bhara milta hai, size 9. Row 4: columns 3 aur 2 khaali hain, column 1 bhara hai, size 4. Jawab 3 rows ke saath 9 hai.

**Kyun ye example?** Isse dikhta hai ki pointer kabhi daayin taraf wapas nahi jaata.

### Brute force

Har row ko ek ek jagah gino, `R * C` tak sawaal. Har row me binary search bhi karo to lagbhag `17 * R` lagte hain, yahan bahut zyada.

### Optimal

`k` rows wala block `k` guna row `k` ki lambai hai, to har row ka sira chahiye. Upar jaate hue lambaiyan badhti nahi. Isliye row `r` ka sira row `r - 1` ke sire par ya uske baayen hai. Ek column `c` rakho, `C` se shuru. Jab tak jagah `(r, c)` khaali hai, `c` ghatao. Har khaali jawab ek column hamesha ke liye hata deta hai, aur har bhara jawab ek row poori karta hai. Yaani zyada se zyada `R + C` sawaal. Best size rakho aur use tabhi badlo jab strictly bada mile.

## Code likho

Input padho, `biggestBlock` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:biggest-full-block-of-sacks-run]]

Time complexity O(R + C) hai aur extra space O(1) hai.

Aam galti: har row ko shuru se search karna aur neeche wali row ki jaankari bhool jaana.

**Seedhi me ek aisa pointer jo kabhi wapas nahi mudta, poora kinara naap deta hai.**
