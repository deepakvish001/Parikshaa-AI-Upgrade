Diwali se pehle cooperative apne members ko khaas daam par ghee bechti hai. Aisi ek sale ko *drive* kehte hain, aur usme tins ki ginti tay hoti hai. Ek drive me ek member ka ek hi claim hota hai, 1 se 3 tins ka.

Shuru me database me ek hi collection hai, `drives`, jisme har drive ka ek document hai aur kuch nahi:

```json
{ "_id": "diwali", "tins": 10 }
```

`tins` total hai. **`drives.js` dobara likho: `claim(id, member, tins)` aur `showDrive(id)`.** Claims kaise rakhne hain ye aap tay karo: nayi fields, nayi collections. Sirf jawab dekhe jaate hain. `server.js` (jo galat input par `400` bhi deta hai) aur `db.js` read-only hain.

**`POST /drives/diwali/claims`**, body `{ "member": 14, "tins": 3 }`. Jo row pehle baithe wahi chalti hai:

| Case | Status | Jawab |
|---|---|---|
| aisi koi drive nahi | `404` | `{ "error": "no such drive" }` |
| ye member utne hi tins pehle claim kar chuka hai; dobara kuch nahi liya jaata | `200` | wahi claim |
| ye member kisi aur ginti ka claim kar chuka hai | `409` | `{ "error": "already claimed" }` |
| jitne maange us se kam tins bache hain | `409` | `{ "error": "not enough left" }` |
| warna naya claim | `201` | `{ "member": 14, "tins": 3 }` |

**`GET /drives/diwali`** `200` deta hai, ya wahi `404`. Claims usi order me hain jisme aaye; koi na ho to `[]`:

```json
{ "total": 10, "left": 5, "claims": [{ "member": 14, "tins": 3 }, { "member": 9, "tins": 2 }] }
```

- `left` aur saare claimed tins ka jod **hamesha** `total` hai, ek hi pal me bahut saari requests aayein tab bhi.
- **Bijli kisi bhi write par ja sakti hai.** Wo write aur uske baad ki har call fail hoti hai jab tak program dobara start na ho; tab tak `500` sahi hai. Phir member bas dobara maangta hai, aur sab aisa hona chahiye jaise kuch hua hi nahi.
- Hosting ek akela server hai, isliye **transactions mumkin nahi**.
