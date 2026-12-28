Nagpur ka sorting hub ek hi server ki teen copies chalata hai. Aage khada gateway har copy se baar-baar do sawaal poochta hai. `/health` fail ho to wo **us copy ko band karke naye sire se start karta hai**. `/ready` na kahe to wo **us copy ko abhi kaam nahi bhejta** aur thodi der me phir poochta hai.

Kal raat database ek minute ke liye chala gaya. Teenon copies baar-baar naye sire se start hui, par ek bhi nahi uthi. **`server.js` theek karo.** `/belts` pehle se sahi hai.

| Request | Sawaal | Haan | Na |
|---|---|---|---|
| `GET /health` | Kya ye program zinda hai? | `200` `{"status": "ok"}` | jawab hi nahi aata |
| `GET /ready` | Kya ye copy abhi apna kaam kar sakti hai? | `200` `{"ready": true}` | `503` `{"ready": false}` |

- Copy apna kaam tab kar sakti hai jab database jawab de, bas.
- Server **shuru se hi** `process.env.PORT` par sunta hai, tab bhi jab database abhi aaya nahi. Wo bahut baad me aa sakta hai; tab `/ready` bina naye start ke haan ho jaata hai.
- Raat ke beech database ja sakta hai, laut sakta hai, aur phir ja sakta hai. `/ready` hamesha batata hai ki **abhi** kya haal hai. `/health` poore waqt `200` rehta hai.
- Jawab me bas yahi fields hain. Database ka apna error uska address aur password bata deta hai.

`database.js` diya hua hai: `connect()`, jise ek baar call karna hai, aur `ping()`. Uske do address `/rehearsal/away` aur `/rehearsal/back` database ko hataate aur wapas laate hain; `server.js` me unki line rehne do. Aap `express` use kar sakte hain.
