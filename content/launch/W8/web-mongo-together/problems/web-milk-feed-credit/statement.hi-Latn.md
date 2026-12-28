Members pashuon ka chaara credit par lete hain. Credit collection `accounts` me hai; `_id` member ka number hai, paisa poore paise me hai:

```json
{ "_id": 14, "paise": 50000 }
```

Ek member doosre ko credit de sakta hai. Har transfer ki ek line `entries` me bhi jaati hai: `{ "from": 14, "to": 21, "paise": 15000 }`.

Abhi credit kho jaata hai: ek account se nikalta hai, doosre tak pahunchta nahi. **`transfers.js` me `transfer(from, to, paise)` ko theek karo.** Baaki files read-only hain. `db.js` aapko `client` aur `db` deta hai; har call 20 ms leti hai. Aap `throw new Refused(status, message)` karte ho to `server.js` wahi jawab bhejta hai.

**`POST /transfers`**, body `{ "from": 14, "to": 21, "paise": 15000 }`:

| Case | Status | Jawab |
|---|---|---|
| ho gaya | `201` | transfer ke baad ke dono accounts |
| dono me se koi account hai hi nahi | `404` | `{ "error": "no such account" }` |
| `from` ke paas `paise` se kam hai | `409` | `{ "error": "not enough credit" }` |

```json
{ "from": { "_id": 14, "paise": 35000 }, "to": { "_id": 21, "paise": 17000 } }
```

- Dono errors lagte hon to `404`. Sab kuch de dena, 0 tak, allowed hai.
- `404` ya `409` ke baad **kuch nahi badla**: na koi account, na koi entry.
- Ek hi pal me kai transfers aa sakte hain, ek hi member se ya usi ko bhi. Har ek ko apna sahi jawab milta hai, koi account 0 se neeche nahi jaata, na paisa khota hai na banta hai, aur `entries` me har `201` ki theek ek line hoti hai.

`GET /accounts` aur `GET /entries` taiyaar hain aur dono collections dikhate hain. `server.js` sirf sahi body aage bhejta hai: do alag poore numbers aur 0 se bade poore paise.
