At the end of a year somebody asks the library's desk for the yearly count. It takes long, and until it is done the desk answers nobody else. **Write `yearlyCount` in `desk.js`, and the file `count-worker.js`**, so that the count runs beside the desk's work. The rest is read-only; the server listens on `process.env.PORT`.

`yearlyCount(year)` returns a promise. Its value is what `countVisits(year)` in `register.js` gives. If `countVisits` throws, the promise is rejected with that error. `server.js` makes the answers of it:

| Request | Status | Answer |
|---|---|---|
| `GET /count/2024` | `200` | `{"year": 2024, "visits": 20100, "cameBack": 20439}` |
| `GET /count/1987` | `404` | `{"error": "No register for 1987"}` |
| `GET /bell` | `200` | `{"onTime": true, "longestSilence": "14 ms"}` |

- The desk's bell rings every 10 ms, as long as Node is free. It must **never be silent for more than 250 ms**, also during a count; `onTime` tells.
- Two people may ask for two years at once. Each gets the count of their own year.
- After an error the server goes on.

**New here:** a worker is a second thread with a file of its own.

- `new Worker(new URL("./count-worker.js", import.meta.url), { workerData: year })` starts it. `Worker` is from `node:worker_threads`.
- In that file, `workerData` is the year, and `parentPort.postMessage(value)` sends a value back. Both are from the same module.
- In `desk.js` the worker gives the event `"message"` with that value, or `"error"` with what was thrown.
