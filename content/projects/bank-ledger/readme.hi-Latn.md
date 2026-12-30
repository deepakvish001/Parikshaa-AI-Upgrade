Ek chhote bank ka ledger. Paisa abhi jaata hai, kisi din, ya har mahine, aur har len-den do baar likha jaata hai.

Server likha hua hai. Har request par wo `{{main}}` ko bulata hai, aur `tick` ko shuru me aur har baar jab din badle. **Aap sirf `{{main}}` badalte ho, aur kuch nahi.**

## Ise kya karna hai

Paisa paise me hai, poora number. Din ek text hai, jaise `"2027-01-31"`.

| Request | Sahi jawab | Mana |
|---|---|---|
| `POST /accounts`, `account`, `lowest` ke saath | `201`, `account`, `lowest`, `balance`: 0 | `409` `account_exists` |
| `GET /accounts/:account` | `200`, wahi teeno | `404` `no_such_account` |
| `POST /transfers`, `key`, `from`, `to`, `amount`, aur shayad `on`, `every` ke saath | `201`, `id` (aap banate ho), `state`: `"done"`, ya `on` ho to `"planned"` | `409` `key_used` (key jaani hui, baatein alag), `400` `bad_amount`, `404` `no_such_account`, `400` `bad_date`, `409` `too_little_money` |
| `GET /transfers/:id` | `200`, `id`, `from`, `to`, `amount`, `next`: agla din ya `null`, `runs`: har ek me `day`, `state` | `404` `no_such_transfer` |
| `GET /ledger` | `200`, `total`, `entries`: har ek me `day`, `transfer`, `account`, `amount` | |

Mana karne ki kai wajah hon to pehli bolo.

## Niyam

1. Account `cash` shuru se hai, `lowest` `null` ke saath: uski koi seema nahi. Jo paise jama kare use usse transfer milta hai.
2. Ek transfer do entry likhta hai: pehle `from` minus amount ke saath, phir `to` amount ke saath. `entries` isi order me hain, aur `total`, unka jod, hamesha 0 hai.
3. Koi transfer `balance` ko `lowest` se neeche nahi le jaata, jo 0 se neeche ho sakta hai. Theek usi par chalta hai.
4. `on` wala transfer us din ka intezaar karta hai. Aisa din na ho, ya aaj ke baad na ho: `bad_date`. `every`: `"month"` ho to wo har mahine usi din phir chalta hai, ya chhote mahine ke aakhri din: 31 January, 28 February, 31 March.
5. Jo baaki hai wo dinon ke order me chalta hai, aur ek hi din par us order me jisme maanga gaya, bahut se din ek saath beetein tab bhi. Uski entry par wahi din hota hai jis din use jaana tha.
6. Us din paisa kam ho to run `"failed"` hai aur dobara nahi hota. Har mahine wala agle mahine phir chalta hai. Baaki har run `"done"` hai, bina `on` wale transfer ka bhi.
7. Wahi `key` aur wahi baatein matlab ek hi transfer: har jawab pehla wala hi hai, saalon baad bhi. Jis request ko mana kiya uski key khaali rehti hai.
8. Ye sab tab bhi sahi rahe jab bahut si request ek hi pal me aayein, aur restart ke baad bhi.

## Aapko kya mila hai

| Call | Kya karta hai |
|---|---|
| `{{today}}` | Aaj ka din. Checks ise aage badhate hain |
| `{{run}}`, `{{all}}` | Likhne wala ek statement, ek query. Har ek thoda samay leta hai |
| `{{whole}}` | Kai kaam ek saath: beech me kuch nahi aata, aur sab likha jaata hai ya kuch nahi |
