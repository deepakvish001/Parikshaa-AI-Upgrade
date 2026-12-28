Farida ka book stall program band hote hi sab bhool jaata hai: kitaabein sirf memory me hain. Sunday ko unhe file me rehna hai; practice ke liye memory kaafi hai. **`file-store.js` me `fileStore(path)` likho, aur `server.js` ko store chunne do.**

Environment ka `BOOK_FILE` tay karta hai: usme koi naam ho, jaise `notebook.json`, to `server.js` us path ke saath `fileStore` use karta hai. Wo gayab ya khaali ho to `memoryStore()` use hota hai aur koi file nahi banti.

`fileStore(path)` ek object return karta hai jisme wahi chaar methods hain jo `memoryStore()` me hain. Har ek promise deta hai, iska:

| Method | Kya deta hai |
|---|---|
| `all()` | saari kitaabon ki list, jis kram me judi thi |
| `find(id)` | kitaab, ya `null` |
| `add({title, price})` | nayi kitaab, `{"id": 1, "title": "Godan", "price": 75}` |
| `remove(id)` | `true`, ya `false` agar aisi kitaab thi hi nahi |

- Restart ke baad bhi kitaabein wahin hain. Method ka promise poora hote hi uska badlaav file me hai.
- Pehle start par koi file nahi hoti. Tab stall khaali hai, aur koi request fail nahi hoti.
- Id 1, 2, 3… chalte hain. Koi id dobara use nahi hoti, chahe uski kitaab ja chuki ho aur program restart hua ho.
- Kai requests ek hi pal me aa sakti hain. Koi kitaab khoti nahi, aur do ko ek hi id nahi milti.
- Method jo deta hai wo lene wale ka hai. Wo use badle to store nahi badalta.

`disk.js` files padhta aur likhta hai, dheere; use hi use karo. File andar se kaisi dikhe, ye aap par hai. `books.js` (routes), `memory-store.js` aur `disk.js` diye hue hain aur read-only hain. Server `process.env.PORT` par sunta hai. Aap `express` import kar sakte hain. Har body sahi hai, har id poora number hai.
