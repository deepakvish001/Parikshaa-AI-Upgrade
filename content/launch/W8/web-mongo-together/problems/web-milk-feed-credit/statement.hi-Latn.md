**`transfers.js` me `transfer(from, to, paise)` theek karo**, taaki members ke beech bheja credit na khoye. Credit `accounts` me hai; `_id` member number, paisa poore paise me:

```json
{ "_id": 14, "paise": 50000 }
```

Har transfer ki ek line `entries` me bhi: `{ "from": 14, "to": 21, "paise": 15000 }`.

Abhi credit ek account se nikalta hai, doosre tak pahunchta nahi. Baaki files read-only hain. `db.js` tumhe `client` aur `db` deta hai; har call 20 ms leti hai. Tum `throw new Refused(status, message)` karte ho to `server.js` wahi jawab bhejta hai.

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
- Kai transfers ek hi pal me aa sakte hain, ek member se ya usi ko bhi. Har ek ko sahi jawab, koi account 0 se neeche nahi, paisa na khoye na bane, aur har `201` ki `entries` me theek ek line.

`GET /accounts` aur `GET /entries` taiyaar hain aur dono collections dikhate hain. `server.js` sirf sahi body aage bhejta hai: do alag poore numbers aur 0 se bade poore paise.
