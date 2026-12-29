**`tanks.js` me `pour(id, milk)` theek karo**, taaki ek tank me ek saath kai pours aayein to books se doodh gayab na ho. Har tank `tanks` collection me ek document hai:

```json
{ "_id": "T1", "litres": 100, "fat": 4, "version": 7 }
```

`fat` percent me hai. `version` batata hai ki tank me kitne pours ho chuke: har pour use 1 badhata hai.

Tank aur pour se naye `litres` aur `fat` kaise nikalte hain, ye `blend.js` me likha hai. Akela pour theek chalta hai. Kai pours ek hi pal me aayein to khaate se doodh gayab ho jaata hai.

Hisaab `blend()` par hi chhodo. Baaki files read-only hain; `db.js` me database ki har call 20 ms leti hai.

**`POST /tanks/T1/pours`**, body `{ "litres": 100, "fat": 6 }`:

| Case | Status | Jawab |
|---|---|---|
| tank hai | `201` | is pour ke baad ka poora tank |
| aisa koi tank nahi | `404` | `{ "error": "no such tank" }` |

```json
{ "_id": "T1", "litres": 200, "fat": 5, "version": 8 }
```

Ek hi pal me 20 tak pours aa sakte hain. **Sab tank me jaate hain aur sabko `201` milta hai**: counter se kabhi nahi kaha jaata ki pour dobara bhejo. Uske baad `litres`, `fat` aur `version` wahi hote hain jo ek ke baad ek aane par hote.

Khaali tank me `litres` 0 aur `fat` 0 hota hai. `GET /tanks/T1` taiyaar hai. `server.js` body jaanchta hai aur `fat` ko zyada se zyada do decimal tak dikhata hai; database me wo waisa hi rehta hai jaisa `blend()` ne diya.
