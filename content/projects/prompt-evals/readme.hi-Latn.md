Ek tool jo prompt ko cases ki list par aazmata hai aur batata hai ki kaun se jawab sahi hain. Phir wo do run ki tulna karta hai.

Server aur model likhe hue hain. **Aap sirf `{{main}}` badalte ho, aur kuch nahi.** Model banaya hua hai: uski file padh lo.

## Ise kya karna hai

| Request | Sahi jawab | Galat ho to |
|---|---|---|
| `POST /runs`, `prompt`, `cases` ke saath | `200`, `run` (uski id: `r1`, `r2`, …), `passed`, `failed`, `errors` (teen number) aur `results` | |
| `GET /runs/:id` | `200`, wahi phir se | `404` `no_such_run` |
| `GET /compare?before=r1&after=r2` | `200`, case ids ki paanch list: `better`, `worse`, `same`, `only_before`, `only_after` | `404` `no_such_run` |

Case me `id`, `input` aur `check` hote hain. Ek run ki sab ids alag hain. Result me `id` aur `result` hote hain:

| `result` | Kab | Aur kya |
|---|---|---|
| `"pass"`, `"fail"` | Model ne jawab diya, aur wo sahi ya galat hai | `answer`, jaisa aaya waisa hi |
| `"error"` | Koi nahi keh sakta ki sahi hai ya nahi | `why`: `"model_failed"` ya `"bad_check"` |

## Checks

| `kind` | Jawab sahi hai jab |
|---|---|
| `"exact"` | aas-paas ke space aur line ke ant hata kar wo `want` wala text ho |
| `"contains"` | list `want` ka har text usme ho; bade-chhote akshar se farak nahi padta |
| `"number"` | uska aakhri number `want` se zyada se zyada `within` door ho. `42,500` matlab 42500, aur aage ka minus gina jaata hai |
| `"json"` | poora jawab ek JSON object ho jisme `want` ki har field usi value ke saath ho. `"2"` aur `2` ek nahi. Zyada field se nuksaan nahi |

Jis jawab me koi number nahi, ya JSON nahi, wo `fail` hai.

## Niyam

1. Model ek baar me 4 call leta hai, sab run milakar. Ek khatam ho aur koi case ruka ho, to agla turant shuru hota hai.
2. `results` cases ke kram me hain, jawab koi bhi pehle aaya ho.
3. Call error throw kare to phir poochho, kul 3 baar. Teesri bhi fail ho to result hai `"model_failed"`.
4. `check` na ho, usme `want` na ho ya koi aur `kind` ho, to result hai `"bad_check"`, aur model se nahi poochha jaata.
5. Ek case ke saath kuch bhi ho, baaki chalte rehte hain.
6. **Tulna** case ki id se hoti hai. `better`: ab pass hai aur pehle nahi tha. `worse`: pehle pass tha aur ab nahi. `same`: baaki sab jo dono run me hain. `error` pass nahi hai. `only_before` purane run ke kram me hai, baaki list naye run ke kram me.

Restart ke baad kuch bachna zaroori nahi.

## Aapko kya mila hai

| Call | Kya karta hai |
|---|---|
| `{{model}}` | Model se poochhta hai aur jawab lautata hai, ek text. Thoda samay leta hai, aur error throw kar sakta hai |
| `{{at_once}}` | Wo ek baar me kitni call leta hai |
