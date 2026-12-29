**`script.js` likho** taaki seat list das das ke pages me aaye. 47 students `data.js` ke `STUDENTS` me, seat order me (fixed).

**Rows.** Table body `#seats` me page ke har student ka `<tr>`, teen `<td>`: seat, naam, branch.

**Buttons.** `Next` (`#next`), `Previous` (`#previous`) ek page aage/peeche. Pehle page par `Previous` `disabled`, aakhri par `Next`.

**Range.** `#range`: `Showing 11 to 20 of 47`. Chhota aakhri page: `Showing 41 to 47 of 47`.

**Branch.** `#branch` select sirf ek branch chhodta hai; `All branches` (value `all`) sab. Pages aur range inhi ko ginte hain. Har choice page 1 se.

- Koi page khaali nahi: theek 10 wali branch ka ek page.
- Branch me koi na ho to rows nahi, `#range` `No student in this branch`, dono buttons `disabled`.

**Example.** Page 3 par `Mechanical` (11 students) chuno: `Showing 1 to 10 of 11`. `Next`: ek row, `Showing 11 to 11 of 11`.
