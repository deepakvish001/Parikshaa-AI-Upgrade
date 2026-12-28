Repair shop me sab log job par remarks likhte hain: "chip ordered", "customer called". Zyada jobs par teen hote hain, kuch par saath, aur koi limit nahi hai. Purana program saare remarks job ke andar rakhta hai, isliye deewar wala board, jo sirf aakhri teen dikhata hai, aaj tak likha har shabd load karta hai.

**`remarks.js` dobara likho**; `server.js` aur `db.js` taiyaar hain. `jobs` ke document me **aakhri teen** remarks hote hain, sabse naya pehle, aur kul ginti:

```json
{"_id": "J-214", "gadget": "Bajaj mixer", "remarkCount": 2,
 "lastRemarks": [{"by": "Dinesh", "text": "Short near the power chip"},
                 {"by": "Salma", "text": "Customer told: 3 more days"}]}
```

**Har** remark, wo teen bhi, `remarks` me apna alag document hai, jiska number uske job me 1, 2, 3 chalta hai:

```json
{"job": "J-214", "n": 2, "by": "Dinesh", "text": "Short near the power chip"}
```

| Function | Kaun use karta hai | Kya deta hai |
|---|---|---|
| `addRemark(no, { by, text })` | `POST /jobs/J-214/remarks` | `{"n", "by", "text"}`, ya `null` agar aisa job nahi (`404`) |
| `board()` | `GET /jobs` | `jobs` ke saare documents, `_id` se, A to Z |
| `remarksBefore(no, before)` | `GET /jobs/J-214/remarks?before=8` | `before` se chhote `n` wale sabse paas ke paanch remarks, bada `n` pehle, `{"n", "by", "text"}` jaise |

- `?before` na ho to server `Infinity` deta hai, isliye sabse naye paanch aate hain. Kuch na bache, ya aisa job na ho: `[]`.
- Jo job hai hi nahi, uske liye kuch nahi likha jaata.
- Das log ek hi pal me ek job par likh sakte hain: koi remark khota nahi aur koi number do baar nahi aata.
- `board` aur `remarksBefore` ek-ek chakkar lagate hain, `addRemark` zyada se zyada do. `GET /meter` usse pehle wali request ke chakkar batata hai.
