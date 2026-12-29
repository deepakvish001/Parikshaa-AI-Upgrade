Do paise wale model ke aage ek gate: ek bada model, ek chhota. College ki har team ka din bhar ka budget hai, paise me.

Server aur model likhe hue hain. **Aap sirf `{{main}}` badalte ho, aur kuch nahi.** Model banaye hue hain: unki file padh lo.

## Ise kya karna hai

| Request | Sahi jawab | Galat ho to |
|---|---|---|
| `POST /ask`, `team`, `question` ke saath | `200`, `answer`, `from`: `"large"`, `"small"` ya `"cache"`, `cost`, `left` | `404` `no_such_team`, `402` `over_budget`, `left` ke saath, `502` `model_failed`, `left` ke saath |
| `GET /report` | `200`, `day`: aaj ki taarikh, jaise `"2026-11-02"`, aur `teams` | |

`teams` me har wo team hai jiska budget hai, naam se a se z tak. Har ek me `team`, `spent`, `left`, aur aaj kya kitni baar hua: `large`, `small`, `cache`, `failed`, `refused`.

## Niyam

1. **Call se pehle.** Andaza hai: sawaal ke token aur us model ka sabse lamba jawab, jod kar uske daam se guna. Call khatam hone tak utna rok kar rakha jaata hai. `left` hai budget, usme se aaj ka kharch kam, aur ruka hua kam.
2. **Kaunsa model.** Bada, agar uska andaza `left` se zyada nahi. Nahi to chhota, isi niyam se. Nahi to `over_budget`, aur kisi model se nahi poochha jaata.
3. **Call ke baad.** `cost` hai model ke bataye `tokens`, uske daam se guna. Sirf wahi kharch hua.
4. Ek team ke kai sawaal ek hi pal me aa sakte hain. Milkar bhi wo budget se aage kabhi nahi jaate.
5. **Jo call fail ho** uska kuch nahi lagta, aur ruka hua wapas aata hai. Gate apne aap dobara koshish nahi karta. Wo sirf `failed` me gina jaata hai.
6. **Wahi sawaal** usi team ka usi din do baar nahi poochha jaata: jawab cache se aata hai aur 0 lagta hai, tab bhi jab kuch nahi bacha. Bade-chhote akshar aur extra space se farak nahi padta. Pehla jawab aane par sawaal jaana hua hai. Doosri team ka jawab kabhi use nahi hota.
7. **Din** India ki aadhi raat se shuru hota hai, UTC se 5 ghante 30 minute aage. Tab har budget phir poora hai, cache khaali hai aur ginti 0. Call us din ki hai jis din poochhi gayi.

Restart ke baad kuch bachna zaroori nahi.

## Aapko kya mila hai

| Call | Kya karta hai |
|---|---|
| `{{ask}}` | Bade model se poochhta hai. `text` aur `tokens` lautata hai, ya error throw karta hai. Chhota bhi aise hi chalta hai |
| `{{price}}`, `{{most}}` | Ek token ka daam paise me, aur sabse lamba jawab token me |
| `{{tokens}}` | Sawaal me kitne token hain |
| `{{budgets}}` | Har team ek din me kitna kharch kar sakti hai |
| `{{now}}` | Samay milliseconds me. Ye ghadi sirf checks ke `POST /clock` se badhti hai |
