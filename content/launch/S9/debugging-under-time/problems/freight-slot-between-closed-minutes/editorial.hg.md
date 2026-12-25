## Samasya

**Ginno ki d lambi maalgaadi kitne minute par chal sakti hai, aur sabse pehla batao.**

```text
Input    Output
3 20 3   6 1
14 15
5 8
19 20
```

Blocks minute 5-8, 14-15 aur 19-20 band karte hain. Khule stretches 1-4, 9-13 aur 16-18 hain, length 4, 5 aur 3. `d = 3` ke saath ye 2, 3 aur 1 start dete hain, kul 6, aur pehla minute 1 hai.

## Samasya samjho

- Block ke dono ends band hain.
- Blocks bina sort ke aate hain aur ek doosre ke andar ho sakte hain.
- `g ≥ d` lambe khule stretch me `g - d + 1` starts hote hain.

> **Note:** Din me 10^9 minute ho sakte hain, isliye ek ek minute mark nahi kar sakte.

## Hal tak pahuncho

### Example 1: block ke andar block

`t = 12`, `d = 2` aur blocks 3-9 aur 4-5 lo. Sort karne par pehla block khula minute 10 tak le jaata hai. Doosra 5 par khatam hota hai, par khula minute 10 hi rehta hai. Stretches 1-2 aur 10-12 hain, jinme 1 aur 2 starts hain. Jawab 3 starts, sabse pehla 1.

**Kyun ye example?** Isme do aam bugs dikhte hain: aakhri block ke end par bharosa, aur aakhri block ke baad wala stretch bhoolna.

### Brute force

Har start minute aazmao aur har block se compare karo. 10^9 minute wale din me ye kabhi khatam nahi hota.

### Optimal

Blocks ko pehle minute se sort karo. `free` rakho, yaani pehla minute jo ab tak kisi block ne band nahi kiya. `s` par shuru hone wale block ke pehle ka stretch `s - free` lamba hai. Lamba ho to gino, phir `free` ko `free` aur `e + 1` me se bada banao. `t + 1` par ek nakli block aakhri stretch band karta hai.

## Code likho

Input padho, `freightStarts` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:freight-slot-between-closed-mi-run]]

Time complexity O(n log n) hai aur extra space O(n) hai.

Aam galti: `free = e + 1` likhna, ya stretch ki length `s - free + 1` lena. Ek minute wale stretch par length check karo.

**Interval sweep me sabse door wala end matter karta hai, aakhri end nahi.**
