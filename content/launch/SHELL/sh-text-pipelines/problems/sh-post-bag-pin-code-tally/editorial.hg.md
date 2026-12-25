## Samasya

**Thaile mein har PIN code ke kitne letters hain, chhote code se list karke?**

```text
Input    Output
4        110001 1
560001   560001 3
110001
560001
560001
```

Code 110001 ek baar aata hai aur 560001 teen baar. Chhota code pehle print hota hai.

## Samasya samjho

- Ek hi code input mein door door aa sakta hai.
- Output mein code pehle aur count baad mein hai.

> **Note:** khaali thaile ka output bhi khaali hai.

## Hal tak pahuncho

### Example 1: thaila jisme ek code wapas aata hai

Codes 302001, 201301, 302001 lo. `sort` ke baad 201301, 302001, 302001 hain. `uniq -c` likhta hai `1 201301` aur `2 302001`, aage spaces ke saath. `awk` pehle doosra field aur phir pehla print karta hai: `201301 1` aur `302001 2`.

**Kyun ye example?** 302001 ke dono letters sort se pehle padosi nahi the.

### Brute force

Har alag code ke liye poore thaile par `grep -c` chalao. 20000 alag codes hon to thaila 20000 baar padha jaata hai, lagbhag 40 crore lines ka kaam.

### Optimal

`sort` barabar codes ko saath laata hai aur answer ka order bhi tay karta hai. Phir `uniq -c` ek hi baar chalta hai aur har group ki lambai line se pehle likhta hai. `awk` blanks par todta hai, isliye aage ke spaces hat jaate hain, aur `print $2, $1` code ko pehle rakhta hai.

## Code likho

Input padho, `tally` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n log n) hai aur extra space O(n) hai.

Aam galti: sort kiye bina `uniq -c` chalana. Jab barabar codes saath aa jaayen tab ye sahi lagta hai.

**Pehle sort, phir uniq: shell ka frequency table yahi jodi hai.**
