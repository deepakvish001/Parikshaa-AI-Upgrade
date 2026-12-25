## Samasya

**Ek dock ki live bookings ki har aisi jodi nikaliye jinka time kuch pal ke liye bhi takraata hai, saath mein shared minutes.**

## Samasya samjho

Yahan intervals half-open hain: start booking ka hissa hai, end nahi.

> **Note:** Do half-open intervals tabhi overlap karte hain jab har ek doosre ke khatam hone se pehle shuru ho.

- NULL `status` matlab pending, woh bhi ginti mein hai.
- Ids se time ka order pata nahi chalta.
- Har jodi ek hi baar aati hai.

## Hal tak pahuncho

**Kyun ye example?** Sample 2 mein booking 12 dono, 11 aur 13, se takraati hai, par 11 aur 13 aapas mein nahi, isliye chain nahi, jodiyan check karni hain. Ids ulti sochiye: badi id pehle shuru ho to "kya doosri pehli ke andar shuru hoti hai" wala check use chhod dega.

Do ranges ke takraane ke saare tareeke (left, right, andar, bahar) likhna lamba aur galti wala kaam hai. Ulta socho: overlap tab **nahi** hota jab ek doosre ke shuru hone se pehle khatam ho jaye. Ise palto to sirf do comparisons bachte hain, `a.starts_at < b.ends_at` aur `b.starts_at < a.ends_at`.

Table ko dock par khud se join karo, `b.booking_id > a.booking_id` se har jodi ek baar rakho, aur dono taraf cancelled rows hatao. Shared hissa baad wale start, `MAX(...)`, se pehle wale end, `MIN(...)`, tak chalta hai.

## Code likho

`status IS NOT 'cancelled'` NULL rows ko rakhta hai, jabki `<>` unhe chupchaap kho deta. Text format time jaisa hi sort hota hai, isliye seedha comparison safe hai.

[[code-tabs]]

## Jaancho aur seekho

Sample 1 mein sirf bookings 1 aur 2 clash karti hain, 30 minutes ke liye. 10:30 par, jab 2 khatam hoti hai, shuru hone wali booking list mein nahi aati.

**Time complexity:** self join ek dock ke andar jodiyan compare karta hai, yaani `D` docks ke liye lagbhag `O(N^2 / D)`; `(dock, starts_at)` par index ise kam karta hai. `P` jodiyon ko sort karne mein `O(P log P)` lagta hai.
