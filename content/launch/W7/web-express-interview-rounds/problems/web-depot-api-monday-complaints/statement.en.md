A bus depot in Pune runs on a small API. On Monday four people called about it:

1. **The workshop:** "Two buses stand here. Our screen says `No such bus`."
2. **Farida, duty clerk:** "It refused my bus: it was in the workshop. I took another. In the evening the driver was in the list twice."
3. **Vinod, fuel pump:** "I typed a reading that was too low. The app said it was saved. Then nothing worked for anybody until the server was started again."
4. **The manager:** "After lunch half the duties were gone from the list. After a restart they were all there."

**Mend the four faults** in `server.js`, `buses.js` and `duties.js`. What works today must go on in the same way. `store.js` is right and locked. Use `express`; it listens on `process.env.PORT`.

**The rules**

| Request | Answer |
|---|---|
| `GET /buses` | all buses |
| `GET /buses/workshop` | those with `state` `workshop` |
| `GET /buses/:no` | the bus |
| `POST /buses/:no/reading` `{"km": 81302}` | the bus with its new `km`; `409` if lower than the last |
| `GET /duties` | all; with `?shift=evening`, `?bus=4120` or both, only those |
| `POST /duties` `{"bus": "4120", "driver": "Rekha More", "shift": "evening"}` | `201`, `Location` and the duty; `409` for a bus in the workshop |
| `DELETE /duties/:id` | `204` |

- An unknown bus or duty: `404`. A wrong body: `400`. A refused request changes nothing.
- An error is `{"error": "No such bus"}`; keep the words of the code.
