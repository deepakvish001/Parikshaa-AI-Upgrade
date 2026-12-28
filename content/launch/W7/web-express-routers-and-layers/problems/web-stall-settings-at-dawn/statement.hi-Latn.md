Ek book stall ka server subah-subah shuru hota hai, aur har Sunday jo alag hota hai wo use environment se milta hai. Wahan sab kuch text hai: `"0"`, `"false"`. **`settings.js` me `readSettings(env)` poora karo**: ye `process.env` jaisa object leta hai aur settings sahi types ke saath deta hai, ya throw karta hai.

| `env` me | Result ka field | Niyam | Na ho to |
|---|---|---|---|
| `STALL_NAME` | `stallName` | text, sirf space nahi; dono siron ke space kaat do | galat |
| `TABLES` | `tables` | poora number, 1 se 40 | galat |
| `DISCOUNT_PERCENT` | `discountPercent` | poora number, 0 se 60 | `10` |
| `HOME_DELIVERY` | `homeDelivery` | bilkul `true` ya `false`, boolean ban kar | `true` |

- Poora number sirf digits se likha jaata hai: `12`, na ki `12kg`, `2.5` ya `1e1`.
- Khaali text `""` ka matlab hai ki setting hai hi nahi.
- Result me yahi chaar fields hain aur wo frozen hai: baad me koi use badal nahi sakta.
- Kuch bhi galat ho to **ek** `Error` throw karo jisme `names` field ho: **saari** galat settings ke pehle column wale naam, kisi bhi kram me.
- Sirf wahi object padho jo aapko diya gaya, `process.env` kabhi nahi.

`{"STALL_NAME": "Kitab Ghar", "TABLES": "12", "HOME_DELIVERY": "false"}` ka result `{"stallName": "Kitab Ghar", "tables": 12, "discountPercent": 10, "homeDelivery": false}` hai.

`server.js` diya hua aur read-only hai. Wo `process.env.PORT` par sunta hai, aaj ki settings `GET /settings` par dikhata hai, ya galat hon to `503` aur `names`; `POST /try` aapka function body par chalata hai. Aap `express` aur `zod` import kar sakte hain.
