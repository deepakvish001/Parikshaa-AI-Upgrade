When a parcel arrives broken, the office in Madurai takes a claim, and the staff pay it. `app.js` is right. What happens when all goes well is tested already; what the office **refuses** is not. **Add tests to `app-test.js`** so that it stays green on every right `app.js`, and is red when one of the refusals is wrong.

| Request | Who | Answer |
|---|---|---|
| `POST /claims` with `{"slip": "MDU-51", "rupees": 800}` | customer, staff | 201 and the claim: `id`, `slip`, `rupees`, `status` `"open"` |
| `GET /claims` | staff | 200 and a list of all claims |
| `POST /claims/:id/pay` | staff | 200 and the claim, now `"paid"` |

The header `authorization: Bearer phone-of-asha` is a customer, `Bearer desk-of-meena` is staff.

| Refused | Status |
|---|---|
| No token, or a token of nobody, on any request | 401 |
| A customer asks for what only staff may do | 403 |
| Staff pay a claim that is not there | 404 |
| A new claim whose `rupees` is not a whole number from 1 to 5000 | 400 |

**After a refusal nothing has changed**: no claim is new, none is paid.

Not promised: the words of an error, how an id looks, more fields, the order of the list. Every answer is JSON. Each `createApp()` begins with no claims.

`node app-test.js` ends with exit code 0 when all tests are green. The checks run your file with other copies of `app.js`: right ones, one of them written in another way, and copies with one bug in a refusal.

Example: Asha asks to pay her own claim. The answer is 403, and the claim is still `"open"`.
