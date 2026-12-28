Sonpur Tigers ka scorer chahta hai ki bade score aur duck alag dikhein. Rang `style.css` me taiyaar hain: class `fifty` wali row sunehri hoti hai, class `duck` wali row neeli. Par rows ko ye classes abhi koi nahi deta. **`script.js` me function `markRow(row, batter)` likho.**

- `row` card ki ek row ka element hai.
- `batter` ek object hai, jaise `{ name: "Asha", runs: 54, out: true }`. Jo batter not out raha uske liye `out` `false` hai (card par `*` dikhta hai).

Function chalne ke baad:

- row par class `fifty` ho jab runs 50 ya usse zyada hon, warna na ho,
- row par class `duck` ho jab runs 0 hon **aur** batter out ho, warna na ho. `0*` duck nahi hai.

Kuch rows par aur classes bhi hain, `captain` ya `keeper`. Har row apni pehle wali classes rakhti hai.

Dono innings me yahi chhe rows page par rehti hain. `page.js` page khulne par har row ke liye tumhara function bulata hai, aur phir jab koi `First innings` ya `Second innings` dabata hai. Isliye pehle ka nishaan hatna chahiye jab wo sach na rahe, aur wahi button do baar dabane se kuch nahi badalna chahiye.

**Example.** First innings: Asha (54) aur Esha (61*) `fifty` hain, Bela (0) `duck` hai. Farah (0*) par koi nishaan nahi.
