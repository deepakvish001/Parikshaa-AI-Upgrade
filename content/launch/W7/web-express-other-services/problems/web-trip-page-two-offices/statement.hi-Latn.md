**`server.js` me `GET /trips/:id` likho**, jo do services se bus trip ka page banata hai: **seats office** ko pata hai kitni seat khaali hain, **news office** ko raaste ki gadbad. `process.env.PORT` par sunta hai; `express` use kar sakte ho.

`offices.js`, jise tum badal nahi sakte, `SEATS_URL` aur `NEWS_URL` export karta hai:

- `GET {SEATS_URL}/trips/A1-0630` ka jawab `{"total": 40, "free": 7}` hai, ya `404` jab aisi trip hai hi nahi.
- `GET {NEWS_URL}/trips/A1-0630` ka jawab texts ki ek list hai, sab theek ho to `[]`.

Hamara `200`:

```json
{"trip": "A1-0630", "seats": {"total": 40, "free": 7}, "news": ["Wardha Road: one lane closed"], "missing": []}
```

- **Dono office se ek hi pal me poocho.** `offices.js` log me likhta hai ki kitne office kaam par lage hain.
- **News office fail ho jaaye:** phir bhi `200`, saath me `"news": null` aur `"missing": ["news"]`, taaki jahan hame pata nahi wahan koi "koi khabar nahi" na samjhe. Fail ka matlab: status `200` nahi, jawab JSON nahi, line toot gayi, ya `process.env.NEWS_MS` milliseconds ke baad bhi poora jawab nahi aaya.
- **Seats office fail ho jaaye**, pehle teen me se kisi tarah: `502` aur `{"error": "The seats office does not answer"}`, news office kuch bhi kahe. Seats office kabhi der nahi karta.
- **Aisi trip nahi hai:** `404` aur `{"error": "No such trip"}`, news office kuch bhi kahe.

Ek kharab jawab se server kabhi rukna nahi chahiye.
