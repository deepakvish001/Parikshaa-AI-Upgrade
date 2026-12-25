## Samasya

**Kitni lines poori hain, kitne students bache, aur aakhri line mein kitni jagah khaali hain?**

```text
Input   Output
2       4 3 2
23 5    5 0 0
20 4
```

23 students aur 5 ki lines mein chaar lines poori hain, jinme 20 students aate hain. Teen bachte hain, isliye 2 jagah khaali hain. 20 students aur 4 ki lines mein kuch nahi bachta.

## Samasya samjho

- `s` `10^12` tak ho sakta hai; bash ke poore numbers 64 bit ke hote hain, isliye ye safe hai.
- Jab division poora ho, to koi chhoti line nahi hoti, aur baad ke dono numbers `0` hain.

> **Note:** yahan bash mein decimals nahi hote; har division poora number deta hai.

## Hal tak pahuncho

### Example 1: ek student zyada

13 students aur 6 ki lines lo. `13 / 6` hai `2`, yaani do lines poori hain. `13 % 6` hai `1`, yaani chhoti line mein ek student khada hai. Khaali jagah hain `(6 - 1) % 6`, yaani `5`. Print hone wali line hai `2 1 5`.

**Kyun ye example?** akela student saaf dikhata hai ki chhoti line mein kaafi jagah khaali rehti hai.

### Brute force

Loop mein students ko ek ek karke lines mein daalo aur gino. Numbers sahi aayenge, par `10^12` students par ye kabhi khatam nahi hoga.

### Optimal

`$(( ))` ke andar bash poore numbers ka hisaab karta hai, aur wahan variables ko `$` ki zarurat nahi. `s / k` poori lines ki ginti hai. `s % k` wo hai jo bach jaata hai. Khaali jagah `k - s % k` hain, siwaay tab jab kuch na bache: tab ye `0` ki jagah `k` deta hai. Ek baar aur `% k` lene se wo `k` `0` ban jaata hai aur baaki har value waisi hi rehti hai.

## Code likho

Input padho, `rows` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(t) hai aur extra space O(1) hai.

Aam galti: sirf `k - s % k` print karna. Har chhoti line par ye sahi hai aur theek tab galat jab saari lines poori hon.

**Multiple tak ki kami nikaalne ke baad ek baar aur `% k` lo, taaki exact case sambhal jaaye.**
