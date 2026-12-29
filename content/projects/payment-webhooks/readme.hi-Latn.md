Ek college fest ticket bechta hai. Student paise de deta hai to payment gateway is service ko ek webhook bhejta hai. Wo wahi webhook kai baar, der se, aur kisi bhi kram me bhej sakta hai.

Server likha hua hai. Har request par wo `{{main}}` ko bulata hai. **Aap sirf `{{main}}` badalte ho, aur kuch nahi.**

## Ek event

`POST /webhooks` ki body JSON hai:

| Field | |
|---|---|
| `id` | Event ki apni id. Gateway event dobara bheje to id wahi rehti hai |
| `type` | `payment.paid` ya `payment.refunded`. Gateway ke paas aur type bhi hain |
| `payment` | Kis payment ki baat hai. Ek payment ke kai refund ho sakte hain |
| `amount` | Paise me, poora number |

`x-signature` header body ka HMAC-SHA256 hai, hex me, aise secret se bana jo sirf gateway aur aap jaante ho.

## Ise kya karna hai

| Request | Sahi jawab | Galat ho to |
|---|---|---|
| `POST /webhooks` | `200`, `seen`: pehli baar `false`, jo event aapke paas pehle se hai uske liye `true` | `401` `bad_signature`, `400` `bad_event` |
| `GET /payments/:id` | `200`, `payment`, `paid`, `refunded`, `state` | `404` `no_such_payment` |
| `GET /ledger` | `200`, `entries` usi kram me jisme liye gaye, har ek me `event`, `payment`, `kind`, `amount`, aur `balance` | |

Aapka code sahi jawab lautata hai, ya `error` inme se ek shabd ke saath. Status server khud banata hai.

## Niyam

1. Signature body ka hai, **ek-ek byte**, jaisi wo aayi. Galat ho ya ho hi nahi, to jawab `bad_signature` hai, aur kuch nahi rakha jaata. Uske baad hi body padhi jaati hai: JSON na ho to wo `bad_event` hai.
2. Event ek hi baar gina jaata hai, chahe kitni baar aaye: ek pal me das baar bhi, restart ke baad bhi.
3. `payment.paid` type ka har event theek ek receipt bhejta hai. Refund koi receipt nahi bhejta.
4. Ledger me `kind` ya `paid` hai ya `refunded`. `balance` matlab jitna paisa aaya, usme se jitna lautaya wo kam.
5. Refund apne payment se pehle aa sakta hai. Use le lo. Payment aane tak `paid` 0 hai aur `state` `waiting` hai.
6. Paisa aa jaaye to `state` `paid` hai jab kuch na lautaya ho, `part_refunded` jab aane se kam lautaya ho, warna `refunded`.
7. Kisi aur type ke event ko `200` aur `seen`: `false` milta hai, aur wo kuch nahi chhodta.

## Aapko kya mila hai

| Call | Kya karta hai |
|---|---|
| `{{secret}}` | Secret, ek text |
| `{{run}}` | Ek statement chalata hai jo SQLite file me likhta hai, har value ke liye ek `?`. Kitni row badli, ye lautata hai |
| `{{all}}` | Ek query chalata hai aur uski rows lautata hai |
| `{{receipt}}` | Student ko receipt bhejta hai. Thoda samay leta hai, aur bheja hua wapas nahi aata |

File restart ke baad bhi rehti hai. Jo table bani hui hai wo bas shuruaat hai: jaise chaho badlo.
