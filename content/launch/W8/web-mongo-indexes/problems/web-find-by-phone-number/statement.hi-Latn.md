**`indexes.js` me `prepare(db)` likho** taaki wo repair shop ki screens ke liye zaroori indexes banaye. Abhi ek customer ke kuch jobs dhoondhne ke liye database **saare 1200** padhta hai. Jawab sahi hain, par mehenge.

**Index** ek chhoti sorted list hai jo database documents ke saath rakhta hai, taaki seedha sahi documents par pahunche. Baaki files taiyaar hain; sawaal `jobs.js` me hain.

Collection `jobs` ka ek job:

```json
{"_id": "K-0118", "phone": "9820010035", "name": "Chetan Solanki", "gadget": "Hand blender", "takenOn": "2025-06-09T21:45:00.000Z"}
```

`GET /meter` batata hai ki usse pehle wali request ke liye database ne kitne jobs dekhe, kitne diye, aur kaun sa index use kiya: `{"looked": 1200, "given": 8, "index": null}`.

| Screen | Kya deti hai | `looked`, zyada se zyada |
|---|---|---|
| `GET /jobs?phone=9820010756` | is phone ke saare jobs | jitne wo deti hai |
| `GET /jobs/newest` | 10 sabse naye, `takenOn` se | 10 |
| `GET /jobs/K-0118` | ek job, `_id` se | 1 (pehle se aisa hi hai) |

- **Zyada se zyada do** indexes banao. `GET /indexes` unhe dikhata hai, `_id` wale ke bina, jise MongoDB khud banata hai.
- `prepare` server ke har start par chalta hai.
