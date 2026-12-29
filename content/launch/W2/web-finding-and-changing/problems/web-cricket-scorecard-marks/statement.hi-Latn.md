**`script.js` me function `markRow(row, batter)` likho** taaki bade score aur duck alag dikhein. `style.css` class `fifty` ko sunehra aur `duck` ko neela banata hai.

- `row` card ki ek row ka element hai.
- `batter` jaise `{ name: "Asha", runs: 54, out: true }`. Not out ke liye `out` `false` (card par `*`).

Call ke baad:

- runs 50 ya zyada hon to class `fifty`, warna nahi,
- runs 0 **aur** batter out ho to class `duck`, warna nahi. `0*` duck nahi.

Kuch rows par `captain` ya `keeper` classes bhi hain. Har row apni pehle wali classes rakhe.

Dono innings me yahi chhe rows. `page.js` page khulne par aur `First innings` / `Second innings` par har row ke liye function bulata hai. To purana nishaan hate jab sach na rahe, aur wahi button dobara dabane se kuch na badle.

**Example.** First innings: Asha (54) aur Esha (61*) `fifty`, Bela (0) `duck`. Farah (0*) par kuch nahi.
