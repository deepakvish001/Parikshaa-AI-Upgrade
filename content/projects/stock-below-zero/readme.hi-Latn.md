Ek hostel ki dukaan ke order. Customer cart bhejta hai, aur dukaan un cheezon ko 10 minute rok kar rakhti hai. Jo samay par paise de, use mil jaati hain.

Code `{{main}}` hai, aur bug usi me hain. **Aap sirf `{{main}}` badalte ho, aur kuch nahi.**

## Log kya kehte hain

1. "Ek lamp bacha tha. Maine aur mere dost ne ek hi samay tap kiya, aur dono ko mil gaya. Dukaan me ek hi tha."
2. "Maine cart me 2 lamp daale, aur baad me 2 aur. Aapke paas 3 the aur aapne haan keh diya." Dukaandaar: "Tab se mere paas minus 1 lamp hai."
3. "Phone dheema tha, to maine Cancel do baar dabaya." Dukaandaar: "Aur ab screen par itne pen hain jitne maine kabhi kharide hi nahi."
4. "Bahut log cart bharte hain aur paise nahi dete. Dopahar tak screen 0 dikhati hai, aur shelf bhari hai. Bank card mana kare tab bhi yahi."
5. "Maine Pay do baar dabaya, aur bank me do payment dikhte hain."

## Ise kya karna hai

| Request | Sahi jawab | Galat ho to |
|---|---|---|
| `POST /holds`, `cart` ke saath, `item` aur `count` ki list | `201`, `hold` (uski id), `state` | `404` `no_such_item`, `409` `not_enough` |
| `GET /holds/:id` | `200`, `hold`, `state` | `404` `no_such_hold` |
| `POST /holds/:id/pay`, `card` ke saath | `200`, `hold`, `state` | `404` `no_such_hold`, `409` `not_open`, `402` `payment_failed` |
| `POST /holds/:id/cancel` | `200`, `hold`, `state` | `404` `no_such_hold`, `409` `not_open` |

Server khud `GET /items/:item` ka jawab `item` aur `free` se deta hai, `GET /charges` me bank ne kya liya, aur bematlab cart par `400` `bad_cart`.

## Niyam

1. Jo ruka hua hai ya bik gaya wo `free` nahi hai, aur `free` 0 se neeche kabhi nahi jaata.
2. Cart poora rukta hai ya bilkul nahi. Usme ek item do baar ho to dono line saath gini jaati hain.
3. `no_such_item` aur `not_enough` ye bhi batate hain ki kaun sa `item`: cart ki pehli line jo nahi chal sakti. Anjaan item ka naam kam pad rahe item se pehle aata hai.
4. Hold `open` hota hai, aur phir inme se theek ek: `paid`, `cancelled`, `failed` (bank ne mana kiya) ya `ended` (10 minute ho gaye).
5. Sirf open hold ka payment ya cancel ho sakta hai. Uske liye do request ek hi pal me aayein to ek hoti hai aur doosri ko `not_open` milta hai.
6. Paise nahi diye gaye to uski cheezein phir se free hain, ek baar.

## Aapko kya mila hai

| Call | Kya karta hai |
|---|---|
| `{{read}}` | Kitne free hain, ya anjaan item ke liye kuch nahi |
| `{{write}}` | Kitne free hain, ye set karta hai |
| `{{change}}` | Ek hi kadam me jodta aur ghatata hai, sab ya kuch nahi. Koi item kam pade to batata hai kaun sa |
| `{{charge}}` | Paise leta hai, ya mana karta hai. Wapas nahi bulaya ja sakta |

Inme se har ek thoda samay leta hai, aur tab tak doosri requests chalti hain. Ghadi jab bhi aage badhti hai, server `sweep` ko bulata hai.
