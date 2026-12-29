**`index.html` ki lines ko ek asli `<table>` banao.** Styles tayyar hain.

| Trip | Hostel Gate | Library | Railway Station |
|---|---|---|---|
| Morning | 07:40 | 07:52 | 08:10 |
| Noon | 12:15 | 12:27 | 12:45 |
| Evening | 17:30 | 17:42 | 18:05 |
| Sunday | No bus | | |

Niyam:

- Table ka `<caption>` `Bus 14 timetable` hai.
- Pehli line `<thead>` me hai. Chaaron cells `<th>` hain, `scope="col"` ke saath.
- Baaki chaar lines ek `<tbody>` me, upar wale order me. Har line ka pehla cell (`Morning`, `Noon`, `Evening`, `Sunday`) `<th>` hai, `scope="row"` ke saath. Times saade `<td>`.
- `Sunday` par **ek** hi cell `No bus` hai jo teeno stops dhakta hai. Teen cells nahi, aur koi cell khaali nahi.
- Purani lines hat jaayen: har time page par ek baar.
