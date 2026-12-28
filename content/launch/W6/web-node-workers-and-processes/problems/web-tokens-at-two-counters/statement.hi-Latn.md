Exam ke dinon me reading room **do counters** par token deta hai. Har counter apna alag process hai, aur aane wale dono me baant diye jaate hain. Ek aur process, office, unhe start karta hai aur book rakhta hai. **`office.js` aur `ask.js` likho**, taaki dono counters ek hi ginti se token dein. Baaki sab read-only hai; server `process.env.PORT` par sunta hai.

| Request | Status | Jawab |
|---|---|---|
| `POST /tokens` `{"name": "Meera"}` | `201` | `{"token": 1, "name": "Meera", "counter": 2}` |
| `GET /tokens` | `200` | book ki saari lines: `[{"token": 1, ...}, ...]` |
| `POST /fall` | `202` | aazmane ke liye: is counter ka process khatam ho jaata hai |

`server.js` pehle process me `openOffice()` chalata hai, aur `cluster.fork()` se start hue har process me `counter.js`. Jawab `counter.js` banata hai, aur unke liye aapka function call karta hai:

- `askOffice({ want: "token", name })` nayi line `{ token, name, counter }` ka promise lautata hai. `counter` us counter ka `worker.id` hai jisne poocha.
- `askOffice({ want: "list" })` us cheez ka promise lautata hai jo `readBook()` deta hai.

**Niyam**

- Token 1, 2, 3… hain, har ek **ek hi baar** diya jaata hai, chahe kisi bhi counter se poocha jaaye aur kitne bhi ek saath poochein.
- `book.js` office ki hai: `writeDown(line)` lambe naam par zyada waqt leta hai. Jawab line likhe jaane ke baad diya jaata hai.
- Har aane wale ko apne naam wali line milti hai.
- Do counters khule rehte hain. Ek gir jaaye to naya uski jagah leta hai, aur ginti aage chalti hai.

**Messages:** counter me `process.send(value)` office ke `cluster` ko event `"message"` deta hai, `worker` aur `value` ke saath. `worker.send(value)` us counter ke `process` ko event `"message"` deta hai. Koi message nahi jaanta ki wo kis sawaal ka jawab hai.
