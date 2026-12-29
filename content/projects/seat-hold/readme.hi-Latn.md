Ek cinema apni seats online bechta hai. Aap seat dabate ho to wo 5 minute ke liye aapki hoti hai. Itne me paise do to seat aapko bik jaati hai. Nahi diye to wo sabke liye khul jaati hai.

Server likha hua hai. Wo har request ke liye `{{main}}` ko bulata hai. **Aap sirf `{{main}}` badalte ho, aur kuch nahi.**

## Ise kya karna hai

| Request | Sahi jawab | Galat ho to |
|---|---|---|
| `GET /seats` | `200`, `free`: wo seats jo na kisi ke paas hold hain, na biki hain | |
| `POST /holds`, `seat` aur `user` ke saath | `201`, hold: `id`, `seat`, `user`, `until` | `404` aisi koi seat nahi, `409` seat kisi ke paas hai |
| `POST /holds/:id/pay` | `200`, `seat`, aur `state`: `"sold"` | `404` aisa koi hold nahi, `410` hold khatam ho chuka |

Aapka code sahi jawab lautata hai, ya `error` in me se ek shabd ke saath: `no_such_seat`, `seat_taken`, `no_such_hold`, `hold_over`. Status server khud banata hai.

## Niyam

1. Hold 5 minute chalta hai. Jis pal `until` aata hai, wo khatam.
2. Ek seat, ek insaan. Tab bhi jab do log ek hi pal me dabayein.
3. Ek hold ke paise do baar diye ja sakte hain. Doosra jawab bilkul pehle jaisa, ghante bhar baad bhi.
4. Biki hui seat server restart hone ke baad bhi biki rehti hai. Hold ka rehna zaroori nahi.

## Aapko kya mila hai

| Call | Kya karta hai |
|---|---|
| `{{now}}` | Samay, milliseconds me. Samay ka har sawaal isi se poochho: checks `POST /clock` se yahi ghadi aage badhate hain, koi aur nahi |
| `{{log}}` | Ek line likh deta hai. Seat hold karne ki har koshish jawab se pehle likhi jaati hai |
| `{{read}}` | Jo list aapne aakhri baar likhi, ya khaali list |
| `{{write}}` | List rakh leta hai. Restart ke baad bhi rehti hai |

Disk ko thoda samay lagta hai. Jab tak aapka code uska intezaar karta hai, doosri requests chalti rehti hain.
