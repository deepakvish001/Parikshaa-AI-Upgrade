**`app/api/huts/[hut]/beds/route.ts` poora karo taaki wo maangi gayi hut ke khaali beds bataye.** Abhi wo hamesha Deodar Hut ki baat karta hai. `lib/huts.ts` ka `bedsOf(hut)` taiyaar hai: wo hut ka naam aur khaali beds deta hai, ya `undefined` jab aisi hut na ho.

| Request | Status | Jawab |
|---|---|---|
| `GET /api/huts/lake/beds` | 200 | `{"name": "Lake Hut", "free": 3}` |
| `GET /api/huts/lake/beds?people=4` | 200 | `{"name": "Lake Hut", "free": 3, "enough": false}` |
| Aisi hut nahi | 404 | `{"error": "…"}` |
| `people` hai par 1 ya usse bada poora number nahi | 400 | `{"error": "…"}` |

- `enough` tab `true` jab har ek ke liye bed ho. Wo jawab me tabhi hai jab address me `people` ho.
- `0`, `-2`, `2.5`, `3x` aur khaali `people=`, sab galat hain. Andaaza mat lagao.
- Bina khaali bed wali hut bhi hut hai: tab `free` `0`.
- Hut pata na ho to jawab 404, `people` kuch bhi kahe.
- `/api/huts/deodar/beds` Deodar ke liye jawab deta rahe.

Errors ke shabd tumhare.
