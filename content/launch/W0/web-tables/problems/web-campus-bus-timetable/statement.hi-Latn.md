Kisi ne Bus 14 ke time seedhi lines me chipka diye. Koi nahi bata sakta ki kaunsa time kis stop ka hai. **`index.html` ki in lines ko ek asli `<table>` me badlo.** Styles taiyaar hain.

| Trip | Hostel Gate | Library | Railway Station |
|---|---|---|---|
| Morning | 07:40 | 07:52 | 08:10 |
| Noon | 12:15 | 12:27 | 12:45 |
| Evening | 17:30 | 17:42 | 18:05 |
| Sunday | No bus | | |

Niyam:

- Table ka ek `<caption>` hai jisme `Bus 14 timetable` likha hai.
- Table ki pehli line `<thead>` me hai. Uske chaaron cell header cell `<th>` hain, `scope="col"` ke saath.
- Baaki chaar lines ek `<tbody>` me hain, upar wale order me. Har line ka pehla cell (`Morning`, `Noon`, `Evening`, `Sunday`) header cell `<th>` hai, `scope="row"` ke saath. Time saade `<td>` cell hain.
- `Sunday` par **ek** hi cell hai, `No bus`, jo teenon stops ko dhakta hai. Teen cell nahi, aur koi cell khaali nahi.
- Purani lines hat gayi hain: page har time ek hi baar dikhata hai.
