Shelves wali ring ko `s` jagah aise ghumao ki saare parcels ko unke doors tak le jaane ke total steps sabse kam hon.

- Ring par `n` jagah hain, number 1 se `n`; jagah `n` ke baad jagah 1 aati hai.
- `n` shelves hain, har ek par ek parcel. Shelf `i` ka parcel jagah `d[i]` wale door ka hai. Kai parcels ek hi door ke ho sakte hain.
- Tum ring ko ek baar `s` jagah ghumate ho, `0 ≤ s < n`. Tab shelf `i` jagah `((i - 1 + s) mod n) + 1` par hoti hai.
- Phir har parcel ghere par chhote raaste se apne door jaata hai. Ek jagah se agli 1 step hai.

**Sabse kam total steps wala `s` chuno.** Barabari me sabse chhota `s` lo.

Function `bestTurn(n, d)` likho (Python aur C me: `best_turn`) jo total aur `s` lautaye.
