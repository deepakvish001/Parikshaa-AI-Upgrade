## Samasya

**Troupes kis order mein chalti hain, aur har ek ko kaunsi position milti hai?**

```text
Input                Output
4                    1:Amli:toli:61
Kheda:mor:42         2:Amli:rang:35
Amli:rang:35         3:Kheda:dhol wale:57
Kheda:dhol wale:57   4:Kheda:mor:42
Amli:toli:61
```

Amli ki do troupes pehle aati hain, 61 marks wali aage, aur phir Kheda ki do.

## Samasya samjho

- Village text ki tarah compare hota hai aur marks numbers ki tarah, zyada se kam.
- Poora tie ho to input ka order bana rehta hai.

> **Note:** Separator `:` hai, kyunki naamon mein spaces ho sakte hain.

## Hal tak pahuncho

### Example 1: dono keys par tie

`Sona:tota:4`, `Sona:aam:8`, `Sona:kela:4` aur `Dhan:ber:2` lo. Village key `Dhan` ko pehle rakhti hai. `Sona` ke andar marks key 8 wale `aam` ko pehle rakhti hai. `tota` aur `kela` dono keys par barabar hain. `-s` ke saath wo aane ke order mein rehte hain, to `tota` teesra aur `kela` chautha hai. `-s` ke bina `sort` poori lines compare karta aur `kela` ko pehle rakhta. Aakhir mein `nl` aage 1 se 4 likhta hai.

**Kyun ye example?** yahan aane ka order naam ke order ka ulta hai.

### Brute force

Bachi hui saari lines mein agli troupe dhoondo, print karo aur hata do. 20000 troupes par list 20000 baar padhi jaati hai.

### Optimal

`-t:` colon par todta hai. `-k1,1` sirf village compare karta hai, aur key ka end zaroori hai: sirf `-k1` baaki line bhi le leta. `-k3,3nr` marks ko numbers ki tarah compare karta hai, sabse bada pehle, aur ye letters sirf isi key par lagte hain. `-s` poori line wala aakhri comparison band karta hai. `nl -ba -w1 -s:` har line par bina padding ke number lagata hai.

## Code likho

Input padho, `parade` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n log n) hai aur extra space O(n) hai.

Aam galti: `-s` chhodne par output tab tak sahi aata hai jab tak do troupes tie na hon, aur phir wo naam se lagti hain.

**Batao ki har key kahan khatam hoti hai, aur aane ka order matter kare to `-s` likho.**
