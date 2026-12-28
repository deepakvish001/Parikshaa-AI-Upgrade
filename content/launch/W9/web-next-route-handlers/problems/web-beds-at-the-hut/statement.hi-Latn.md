Doosre log club ke liye apps likhte hain, aur wo jaanna chahte hain ki kisi hut me aaj raat kitne bistar bache hain. `/api/huts/deodar/beds` address jawab deta hai, par wo hamesha Deodar Hut ki hi baat karta hai, chahe koi bhi hut poocha jaaye.

**`app/api/huts/[hut]/beds/route.ts` poora karo.** `lib/huts.ts` ka `bedsOf(hut)` taiyaar hai. Wo hut ka naam aur uske khaali bistar deta hai, ya `undefined` jab club ke paas aisa hut na ho.

| Request | Status | Jawab |
|---|---|---|
| `GET /api/huts/lake/beds` | 200 | `{"name": "Lake Hut", "free": 3}` |
| `GET /api/huts/lake/beds?people=4` | 200 | `{"name": "Lake Hut", "free": 3, "enough": false}` |
| Aisa koi hut nahi | 404 | `{"error": "…"}` |
| `people` hai par 1 se upar ka poora number nahi | 400 | `{"error": "…"}` |

- `enough` tab `true` hai jab har ek ke liye bistar ho. Wo jawab me tabhi hota hai jab address me `people` ho.
- `0`, `-2`, `2.5`, `3x` aur khaali `people=`, sab galat hain. Andaaza mat lagao ki kya matlab tha.
- Jis hut me koi bistar khaali nahi wo bhi hut hai: tab `free` `0` hai.
- Hut pata hi na ho to jawab 404 hai, `people` kuch bhi kahe.

Errors ke shabd tumhare apne hain.
