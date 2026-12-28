> **From: Leena, front desk, Sharma Classes**
>
> Kabir Khanna now comes in the evening. I open **Morning batch**, choose Evening batch beside his name and press **Move**. It says "Saved: Kabir Khanna, Evening batch", and he still stands in the morning list. The next day, after the server had been started again, he was where he belongs. New students are in their list at once.
>
> **And from Mrs. Rao, evening teacher:** in the morning, when I am the first to open the page, I press **Morning batch** by mistake and then quickly **Evening batch**. The button and the heading say Evening batch, but Asha, Bilal and Mary stand under it. When I press more slowly it is right.

**Find out why and repair it.** The register is on an old computer in the office and is slow; that will not change.

How it should work:

| Request | Answer |
|---|---|
| `GET /api/batches/:id/students` | `200` and `[{"roll": 4, "name": "Deven Patil"}, …]`, by roll number; `id` is `morning`, `evening` or `weekend` |
| `POST /api/batches/:id/students` with `{"name": "Nida Siddiqui"}` | `201` and `{"roll": 8, "name": "Nida Siddiqui", "batch": "weekend"}` |
| `PUT /api/students/:roll/batch` with `{"batch": "evening"}` | `200` and `{"roll": 3, "name": "Kabir Khanna", "batch": "evening"}` |
| `GET /api/students/:roll` | `200` and the student, as after a move |
| `GET /api/health` | `200` and `{"reads": 2}`: how many lists were read from the register since the start |

- As soon as a move is answered, every list is right.
- As long as nobody moves or joins, a list is read from the register only once, however often it is asked for.
- The page always shows the students of the batch that was pressed last.
- No such student or batch: `404`. A move to a batch that does not exist: `400`. Both with `{"error": "..."}`.

The server listens on `process.env.PORT` and uses `express`.
