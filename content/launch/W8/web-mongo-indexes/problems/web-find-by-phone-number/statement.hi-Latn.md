Ek customer counter par aakar phone number batata hai. Repair shop me 1200 jobs hain, aur is customer ke thode se jobs dhoondhne ke liye database **poore 1200** padhta hai. Jawab sahi hain. Bas kharcha bahut zyada hai.

**Index** ek chhoti sorted list hai jise database documents ke saath rakhta hai, taaki wo seedhe sahi documents par ja sake. **`indexes.js` me `prepare(db)` likho** jo in screens ke liye zaroori indexes banaye. Baaki files taiyaar hain; sawaal `jobs.js` me hain.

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
- `prepare` server ke har start par chalta hai, tab bhi jab indexes pehle se bane hon.
