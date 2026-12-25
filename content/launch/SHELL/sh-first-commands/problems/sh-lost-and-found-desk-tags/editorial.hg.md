## Samasya

**Ek line ko class, section aur kai words wali description mein kaise padhein?**

```text
Input                   Output
2                       blue water bottle -> 7-B
7 B blue water bottle   maths   box -> 10-A
10 A maths   box
```

`read` pehle naam ko `7` deta hai, doosre ko `B` aur teesre ko `blue water bottle`. Tag mein description pehle aati hai.

## Samasya samjho

- Sirf pehle do words ki apni jagah hai; unke baad ka sab kuch description hai.
- Yahan backslash ek aam letter hai, aur description ke andar ke lagataar spaces bachne chahiye.

> **Note:** backslash aur spaces ke liye shell ke apne rules hain, aur jahan wo text badlein wahan unhe band karna padta hai.

## Hal tak pahuncho

### Example 1: gap aur backslash wali description

Line `6 C ink  pot\1` lo, jisme `pot` se pehle do spaces hain. `read -r class section item` se `6`, `C` aur `ink  pot\1` store hote hain. Phir print command `ink  pot\1 -> 6-C` likhta hai. `-r` ke bina backslash gayab ho jaata; quotes ke bina do spaces ek ban jaate.

**Kyun ye example?** dono aam galtiyan is ek line ko alag alag tarah se badalti hain.

### Brute force

Poori line ek variable mein padho aur text operations se tukde kaatte jao jab tak sirf description na bache. Ye chalta hai, par lamba hai aur ek space ki galti aasani se ho jaati hai.

### Optimal

`read` line ko spaces par kaatta hai aur tumhare diye naamon mein ek ek word bharta hai. Aakhri naam khaas hai: use line ka baaki hissa milta hai, andar ke spaces ke saath, aur dono kinaaron ke spaces hat jaate hain. Flag `-r` ka matlab hai raw: backslash letter hi rehta hai. Print karte waqt `"$item"` ko double quotes mein rakho, taaki bash use ek argument ki tarah de. `%s` wala `printf` use bina badle print karta hai.

## Code likho

Input padho, `tag` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(total length) hai aur extra space O(length of one line) hai.

Aam galti: quotes ke bina `echo $item` likhna. Bash value ko words mein todta hai aur `echo` unhe ek space se jodta hai, isliye gaps kho jaate hain.

**`read -r` lagao, aakhri variable ko baaki sab lene do, aur print karte waqt quotes lagao.**
