## Samasya

**November 2026 ki wo gate entries dhoondho jo raat mein der se hui, 22:30 se 04:00 tak.**

## Samasya samjho

Dates `2026-11-05` jaisa text hain aur times `23:10` jaisa text. Dono ki chaudai tay hai aur badi unit pehle aati hai, isliye text ka kram aur samay ka kram ek hi hai.

> **Note:** `x BETWEEN a AND b` ka matlab hai `x >= a AND x <= b`. Dono chhor shaamil hote hain, aur `a` chhota wala hona chahiye.

## Hal tak pahuncho

Date wala hissa ek range hai. Time wala hissa aadhi raat paar karta hai, isliye `BETWEEN '22:30' AND '04:00'` kuch bhi match nahi karta: text kram mein koi time 22:30 ke baad aur 04:00 se pehle dono nahi ho sakta. Isliye use do ranges mein todte hain aur `OR` se jodte hain.

Brackets zaroori hain. `AND` pehle chalta hai aur `OR` baad mein, isliye brackets ke bina doosri time range date ko dekhti hi nahi.

**Kyun ye example?** September ki `02:00` wali entry bina brackets wali query mein aa jaati hai, jabki wo November ki hai hi nahi.

## Code likho

Doosra tab seedhe comparisons use karta hai. Usme upar ki date "1 December se pehle" hai.

[[code-tabs]]

## Jaancho aur seekho

Pehle sample mein entry 1 aur 3 rehti hain. Entry 2 time test par aur entry 4 date test par fail hoti hai.

**Time complexity:** `entry_date` par index ho toh scan ek mahine tak simat jaata hai; bina index ke saari `n` rows padhi jaati hain, `O(n)`, aur `k` results `O(k log k)` mein sort hote hain.

**Aam galtiyan:** brackets bhoolna, `>=` ki jagah `>` likhna, aur pehla ya aakhri din chhod dena.

**Jab range ghoom kar wapas aaye, do ranges likho aur unhe brackets mein rakho.**
