## Samasya

**Do books ko ball by ball kaise compare karein, chahe length alag ho ya ek khaali ho?**

```text
Input   Output
1       ball 2: A=4 B=6
4       mismatches 1
W
--
1
6
W
```

Ball 1 aur ball 3 same hain. Ball 2 A mein `4` aur B mein `6` hai, isliye ek line aur `mismatches 1` print hota hai.

## Samasya samjho

- Ball `K` har book ki line `K` hai.
- Jo line nahi hai wo `-` dikhti hai.
- Poori line compare hoti hai, extra shabd ke saath.

> **Note:** `NR` files ke paar ginta rehta hai; `FNR` har file par 1 se shuru hota hai.

## Hal tak pahuncho

### Example 1: Ek book pehle ruk gayi

A ko `1`, `2`, `3` aur B ko `1`, `W` maano. A padhte hue teen lines store hoti hain. B mein line 1 match karti hai, line 2 `ball 2: A=2 B=W` print karti hai. Aakhir mein B ki 2 lines thi aur A ki 3, to `ball 3: A=3 B=-` aata hai, phir `mismatches 2`.

**Kyun ye example?** Isme padhte waqt compare bhi chahiye aur `END` mein bachi balls bhi.

### Brute force

Ball numbers par loop chalakar har line `sed` se nikaalo. Har ball ke liye files dobara padhi jaati hain aur ye bahut slow ho jaata hai.

### Optimal

Dono files ek hi awk ko do. Pehli file ke liye `a[FNR]` store karo aur uski length yaad rakho. Doosri mein `a[FNR]` dekho, `(FNR in a)` se A chhoti hone par `-` chuno, aur yaad rakho B kahan tak gayi. `END` mein us ke aage ki A ki balls print karo.

## Code likho

Input padho, `compare` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n) hai aur extra space O(n) hai.

Aam galti: Pehli file pehchanne ke liye `NR == FNR` lagana: wo khaali ho to doosri file bhi test pass kar deti hai.

**`FNR` do files ko line se milata hai; `FILENAME` unhe alag batata hai.**
