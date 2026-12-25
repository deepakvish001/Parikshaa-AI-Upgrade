## Samasya

**Har player line se naam, innings ki ginti aur aakhri score kaise print karein?**

```text
Input        Output
Aman:12:30   Aman|2|30
Bina:7:0     Bina|2|0
```

Pehle sample mein har line ke teen fields hain, isliye innings 2 hain aur aakhri field aakhri score ban kar print hota hai.

## Samasya samjho

- Colon ek field khatam karta hai aur agla shuru karta hai; space yahan normal letter hai.
- Lines ki length alag alag hai, isliye fixed field number se aakhri score nahi milega.
- Output input ka order hi rakhta hai.

> **Note:** Default mein awk blanks par todta hai. Separator `-F` se batana padta hai.

## Hal tak pahuncho

### Example 1: Meera ka card

Line `Meera Iyer:14:0:27` lo. `:` par todne se chaar fields milte hain: `Meera Iyer`, `14`, `0`, `27`. To `NF` 4 hai, innings 3 hain aur `$NF` 27 hai. Print hota hai `Meera Iyer|3|27`.

**Kyun ye example?** Isme space wala naam hai aur do se zyada innings hain, yahi do cheezein laparwah code ko todti hain.

### Brute force

`while read` loop har line ko array mein todkar tukde gin sakta hai. Kaam karta hai, par hazaaron lines par shell loop slow hai aur likhne mein lamba.

### Optimal

awk apna block har line par ek baar chalata hai. Line pehle hi `$1`, `$2` mein kati hoti hai, aur `NF` unki ginti rakhta hai. Input ke liye `-F:` aur output ke liye `-v OFS='|'` do, phir `$1`, `NF - 1` aur `$NF` comma se alag karke print karo. Comma ki wajah se hi awk values ke beech `OFS` lagata hai.

## Code likho

Input padho, `card` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(total characters) hai aur extra space O(1) hai.

Aam galti: Aakhri score ke liye `$3` likhna, ya default separator chhod dena jisse do shabdon wala naam toot jaata hai.

**`NF` fields ki ginti hai, `$NF` aakhri field.**
