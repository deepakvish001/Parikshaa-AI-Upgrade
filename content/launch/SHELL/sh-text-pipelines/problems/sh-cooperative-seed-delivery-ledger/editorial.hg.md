## Samasya

**Kisne kitna diya, kin members ne kuch nahi diya, aur kaunse ids anjaan hain?**

```text
Input       Output
3 4         GOT 34 Kamla 70
21 Balbir   GOT 21 Balbir 25
34 Kamla    NONE 57 Deep
57 Deep     GUEST 80 12
34 40
21 25
34 30
80 12
```

Kamla aur Balbir dono lists mein hain, Deep sirf roster mein, aur 80 sirf log mein.

## Samasya samjho

- Log mein har id ki kai lines hain, isliye pehle jodna padega.
- Teeno groups ka order alag hai.

> **Note:** `join` ko jo order chahiye wo print wala order nahi hai.

## Hal tak pahuncho

### Example 1: alag lambai ke ids

Roster `6 Om`, `15 Uma` aur log `40 2`, `6 3`, `6 4` lo. Log jodne par `40 2` aur `6 7` milte hain. Text ki tarah `15` `6` se pehle aata hai, aur `40` bhi `6` se pehle. Do sorted streams ka seedha `join` sirf id 6 paata hai aur `6 Om 7` deta hai. `join -v 1` `15 Uma` paata hai, jiski koi delivery nahi. `join -v 2` `40 2` paata hai, jiska koi member nahi.

**Kyun ye example?** yahan text order aur number order alag hain, aur teeno groups ko ek ek line milti hai.

### Brute force

Har member ke liye poora log scan karo, aur log ke har id ke liye roster. Dono mein 40000 lines par ye bahut slow hai.

### Optimal

`awk` ka ek pass har id ke kilogram jodta hai. `join` id par text ki tarah sorted do streams padhta hai, jo `<( ... )` use bina tumhari kisi temporary file ke de deta hai. Uska option `-v` ek side ki wo lines print karta hai jinhe jodi nahi mili. Har `join` ke baad numeric `sort` us group ko print order mein lagata hai aur `sed` aage shabd jodta hai.

## Code likho

Input padho, `ledger` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O((n + m) log(n + m)) hai aur extra space O(n + m) hai.

Aam galti: `join` se pehle `-n` se sort karna natural lagta hai, par `join` text compare karta hai aur phir matches chhod deta hai.

**Milaane ke liye text ki tarah sort karo, aur print ke liye numbers ki tarah dobara.**
