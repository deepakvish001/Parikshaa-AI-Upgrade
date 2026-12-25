Ek sorting ring par gol ghere me `n` jagah hain, number 1 se `n`; jagah `n` ke baad jagah 1 aati hai. Ring par `n` shelves hain, har ek par ek parcel. Shelf `i` ka parcel jagah `d[i]` wale door ka hai. Kai parcels ek hi door ke ho sakte hain.

Unload karne se pehle tum poori ring ko `s` jagah ghumate ho, jahan `0 ≤ s < n`. Tab shelf `i` jagah `((i - 1 + s) mod n) + 1` par khadi hoti hai. Uske baad har parcel apni shelf se apne door tak ghere par chhote wale raaste se le jaaya jaata hai. Ek jagah se agli jagah 1 step hai.

**Aisa `s` chuno ki saare parcels ke steps ka total sabse kam ho.** Agar kai `s` par total same aaye, to sabse chhota lo.

Function `bestTurn(n, d)` likho (Python aur C me: `best_turn`) jo total aur `s` lautaye.
