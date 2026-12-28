Saal ke end me koi library ke desk se poore saal ki ginti maangta hai. Isme waqt lagta hai, aur tab tak desk kisi aur ko jawab nahi deta. **`desk.js` me `yearlyCount` aur poori file `count-worker.js` likho**, taaki ginti desk ke kaam ke saath-saath chale. Baaki sab read-only hai; server `process.env.PORT` par sunta hai.

`yearlyCount(year)` ek promise lautata hai. Uski value wahi hai jo `register.js` ka `countVisits(year)` deta hai. `countVisits` throw kare to promise usi error ke saath reject hota hai. `server.js` isse jawab banata hai:

| Request | Status | Jawab |
|---|---|---|
| `GET /count/2024` | `200` | `{"year": 2024, "visits": 20100, "cameBack": 20439}` |
| `GET /count/1987` | `404` | `{"error": "No register for 1987"}` |
| `GET /bell` | `200` | `{"onTime": true, "longestSilence": "14 ms"}` |

- Desk ki ghanti har 10 ms par bajti hai, jab tak Node khaali hai. Wo **250 ms se zyada kabhi chup na rahe**, ginti ke dauraan bhi nahi; `onTime` yahi batata hai.
- Do log ek saath do saal pooch sakte hain. Har ek ko apne saal ki ginti milti hai.
- Error ke baad server chalta rehta hai.

**Yahan naya:** worker ek doosra thread hai jiski apni file hoti hai.

- `new Worker(new URL("./count-worker.js", import.meta.url), { workerData: year })` use start karta hai. `Worker` `node:worker_threads` se aata hai.
- Us file me `workerData` saal hai, aur `parentPort.postMessage(value)` value wapas bhejta hai. Dono usi module se hain.
- `desk.js` me worker event `"message"` deta hai us value ke saath, ya `"error"` us cheez ke saath jo throw hui.
