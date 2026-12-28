Ek repair shop har cheez ke liye ek card bharti hai: kiska hai, kya hai, kya kharabi hai, aur saath me kya aaya. Purane program ne teen tables wala design copy kiya tha, isliye ek card **teen collections** me bikhra hai, aur use dikhane me database ke teen chakkar lagte hain.

**`store.js` dobara likho** taaki ek card `cards` me **ek hi document** ho, aur kisi doosre collection me kuch na likha jaaye. `server.js` aur `db.js` taiyaar hain. Document me bas yahi fields hain (aur uska `_id`):

```json
{"no": "K-118", "customer": {"name": "Farida Shaikh", "phone": "9820011223"},
 "gadget": "Philips mixer", "faults": ["Jar leaks", "Burning smell"], "left": ["Big jar"]}
```

| Function | Kaun use karta hai | Kya deta hai |
|---|---|---|
| `addCard(card)` | `POST /cards` | card, jaisa aaya tha |
| `readCard(no)` | `GET /cards/K-118` | card, ya `null` (server `404` deta hai) |
| `cardsOf(phone)` | `GET /cards?phone=9820011223` | us customer ke cards, `no` se A to Z; koi na ho to `[]` |
| `addFault(no, text)` | `POST /cards/K-118/faults` | card, nayi kharabi sabse aakhir me, ya `null` |

- Jawab me `_id` kabhi nahi dikhta.
- **Har function ek hi chakkar lagata hai.** `GET /meter` batata hai ki usse pehle wali request ne kitne chakkar lagaye: `{"trips": 1}`.
- Do log ek hi pal me ek card par kharabi jod sakte hain. Dono kharabiyan rehni chahiye.
- Card ke number pad par chhape hain, isliye koi number do baar nahi aata. Ek card par zyada se zyada das kharabiyan hoti hain.
