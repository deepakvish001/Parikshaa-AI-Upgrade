## Samasya

**Geele slots ki ginti ke saath badhne wale budget me, range counts se saare geele slots batao.**

```text
Input   Output
8 2     2
3 6     3 6
```

Poori belt me 2 geele slots hain. Baayen aadhe 1-4 me 1 hai, to daayen aadhe me bina pooche 1 hai. Yahi niyam dono aadhon ke andar chalta hai.

## Samasya samjho

- Scan ginti deta hai, jagah nahi.
- Budget `d` par tika hai, to sookhe hisson ka kharcha lagbhag zero hona chahiye.
- Sabse pehle poori belt ki ginti poochni hai.

> **Note:** Koi hissa poora geela ho to aage koi sawaal nahi chahiye.

## Hal tak pahuncho

### Example 1: chaar slots wali belt jisme ek geela hai

`n = 4` lo aur slot 3 geela. 1-4 scan karo: 1 aata hai. 1-2 scan karo: 0 aata hai, to bina pooche 3-4 me 1 hai. Slot 3 scan karo: 1 aata hai, to slot 4 sookha hai. Teen scans, aur budget bhi 3 hai.

**Kyun ye example?** Isse dono muft jawab dikhte hain, ek daayen aadhe ka aur ek aakhri slot ka.

### Brute force

Har slot akela scan karo, `n` sawaal. 100000 slots aur das geele hon to budget isse bahut kam hai.

### Optimal

Ek function likho jise ek hissa aur usme geele slots ki ginti milti hai. Ginti 0 ho to ruko. Lambai ke barabar ho to har slot geela hai. Warna sirf baayan aadha scan karo; baaki daayen me hain. Sawaal sirf aadhe geele hisse par kharch hota hai. Depth `h` par zyada se zyada `2^h` hisse hain, aur unme se zyada se zyada `d` me geela slot hai. To depth `h` ka kharcha zyada se zyada `min(2^h, d)` hai, jo theek budget hai, plus pehla scan.

## Code likho

Input padho, `wetSlots` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:find-every-wet-slot-on-belt-run]]

Time complexity O(d log(n / d) + d) questions hai aur extra space O(log n) besides the answer hai.

Aam galti: dono aadhe scan karna. Doosra jawab pehle se pata hai aur tum do baar paise dete ho.

**Poore ki ginti me se ek hisse ki ginti ghatao to doosra hissa muft milta hai.**
