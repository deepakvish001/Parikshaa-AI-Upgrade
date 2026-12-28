Class 9 ne school mele ka hisaab rakha. Total jaldi me stalls ke beech me likh diya gaya, isliye principal ne `Total` ko paanchva stall samajh liya. **`index.html` me table ko uske teen hisse do aur total ko uski jagah par le jao.** Styles taiyaar hain: wo har hisse ko apna rang dete hain.

Niyam:

- Column ke naamon wali row (`Stall`, `Spent (₹)`, `Earned (₹)`) ek `<thead>` me hai. Uske teenon cells `<th>` hi rehte hain.
- Chaaron stall **ek** hi `<tbody>` me hain, usi order me jisme abhi hain. Total unke beech nahi hai.
- Total wali row `<tfoot>` me hai. Wahan `Total` shabd header cell, `<th>`, hai; uske dono number `<td>` hi rehte hain.
- File me hisse is order me aate hain: `<thead>`, `<tbody>`, `<tfoot>`.
- Koi number nahi badalta. Table me ab bhi chhah rows hain, aur total ek hi baar hai.

Example: kaam poora hone par page ki aakhri row me laal patti par `Total`, `1,870`, `5,600` dikhta hai, aur uske theek upar wali row `Second-hand books` hai.
