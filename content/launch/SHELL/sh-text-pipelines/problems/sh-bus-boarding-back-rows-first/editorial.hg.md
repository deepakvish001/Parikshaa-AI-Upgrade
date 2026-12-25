## Samasya

**Line ko row se, badi pehle, kaise order karein bina same row walon ko hilaye?**

```text
Input     Output
3         Boarding
asha 12   1 ravi 30
ravi 30   2 zoya 25
zoya 25   3 asha 12
          Doors closed
```

Rows 12, 30 aur 25 hain. Badi pehle rakhne par `ravi`, `zoya`, `asha` aate hain, aur unhe 1 se 3 number milte hain.

## Samasya samjho

- Line ka order hi input ka order hai.
- Tie par wahi order rehna chahiye, to naam se faisla nahi ho sakta.

> **Note:** aage wala number chadhne ka order ginta hai, line mein jagah nahi.

## Hal tak pahuncho

### Example 1: ek row mein do log

`kiran 4`, `bela 8`, `asha 4` lo. Row 8 pehle chadhti hai. Row 4 mein `kiran`, `asha` se aage khada hai, to `kiran` pehle jaata hai, chahe alphabet mein `asha` pehle ho.

**Kyun ye example?** yahan naam ka order aur line ka order alag hain.

### Brute force

Row 100 se 1 tak har row ke liye line dobara padho aur us row ke log print karo. Ye sahi hai, par line ko store karke sau baar padhna padta hai.

### Optimal

`sort -s -k2,2nr` field 2 ko number ki tarah, badi pehle, sort karta hai. `-s` sort ko stable banata hai: barabar keys wali lines jaise aayi thi waise hi rehti hain. Phir `nl` lines ko number deta hai. `-w1` number se pehle ki padding hatata hai aur `-s' '` uske baad ek space rakhta hai.

## Code likho

Input padho, `boarding_order` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n log n) hai aur extra space O(n) hai.

Aam galti: chhote se bada sort karke `tac` se ulta karna, jisse ek row ke andar ke log bhi ulte ho jaate hain.

**Tie par order bachana ho to `sort -s` likho.**
