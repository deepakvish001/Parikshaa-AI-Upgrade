**`limiter.js` theek karo taaki caller ko kisi bhi 60 seconds me zyada se zyada 5 copies milein.** Abhi wo ghadi ke minute se ginta hai: `10:00:55` par paanch aur `10:01:00` par paanch aur, dono nikal jaati hain.

**`POST /copies`** `{"report": "R-204"}`, header `Authorization: Key asha-19`:

| Case | Jawab |
|---|---|
| **Pichle 60 seconds** me caller ki 5 se kam copies hain | `201` |
| 5 ho chuki hain | `429`, `{"error": "…"}` aapke apne words me, aur `Retry-After` |

- **Kisi bhi** 60 seconds me 5 se zyada copies nahi. Jo copy theek 60 seconds purani hai wo ab nahi gini jaati.
- Mana hui requests nahi gini jaati.
- `Retry-After` wo time hai jab tak gini hui sabse purani copy bahar jaaye, poore seconds me, upar round. Example: `10:00:55` par paanch copies, ek request `10:01:05` par: `Retry-After: 50`.
- Callers ko hamesha ke liye mat rakho. `size()` batata hai ki memory me kitne hain. Jisne pichle ek ghante me copy nahi li, wo kisi ki bhi agli request ka jawab jaane tak hat chuka ho. Baakiyon ki ginti bani rahe.

`who.js` caller ka naam `req.caller` me rakhta hai. Time `now()` se lo, `Date.now()` se nahi, aur koi timer mat lagao. `/bench/...` sirf is exercise ke liye hai: wo ghadi aage karta hai aur `size()` dikhata hai. Asli server me ye nahi hota.
