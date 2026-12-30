Fest ki dukaan ke coupon. Student ek bill aur zyada se zyada do code laata hai, poochhta hai kitna hua, aur paise deta hai.

Server, list `coupons.json` aur till likhe hue hain. **Aap sirf `{{main}}` badalte ho, aur kuch nahi.**

## Ise kya karna hai

Saara paisa poore paise me hai: `45000` matlab 450 rupaye.

| Request | Sahi jawab | Galat ho to |
|---|---|---|
| `POST /quotes`, `student`, `bill`, `codes` (ek list) ke saath | `200`, `bill`, `off`, `pay`, `coupons`: har ek me `code`, `off` | niyam 6 dekho |
| `POST /orders`, wahi sab ke saath | `201`, `order` (uski id) aur jo quote me hota hai wo sab | niyam 6 dekho, aur `402` `till_refused` |
| `POST /orders/:id/cancel` | `200`, `order`, `back`: jitna diya gaya tha | `404` `no_such_order`, `409` `cancelled_already` |
| `GET /coupons/:code` | `200`, `code`, `left`: kitne use bache hain | `404` `no_such_coupon` |

## Niyam

1. `percent` coupon us rakam ka `percent` kam karta hai jo abhi deni baaki hai, neeche ke poore paise tak round, aur `cap` se zyada kabhi nahi (`{{nothing}}`: koi cap nahi). `flat` wala `flat` paise kam karta hai. Koi coupon baaki rakam se zyada kam nahi karta.
2. Pehle percent wale lagte hain, phir flat wale. Ek hi kism ke do alphabet ke kram me lagte hain. Jawab me `coupons` isi kram me hai.
3. `min` ko poore `bill` se tola jaata hai, har coupon se pehle.
4. Ek student ek coupon ek hi baar use karta hai, aur saare student milkar use `uses` baar.
5. Quote kuch use nahi karta, par unhi wajahon se mana hota hai jinse order.
6. Inme se jo pehla sach ho wahi jawab hai: do se zyada code, `422` `too_many_coupons`; code jo list me nahi, `404` `no_such_coupon`; do code jo ek hi hain ya dono par `together` nahi, `422` `not_together`; kisi `min` se chhota bill, `422` `below_minimum`; coupon jo ye student use kar chuka, `409` `used_already`; coupon jiska koi use nahi bacha, `409` `used_up`.
7. Till har order ke liye `pay` leta hai, 0 ho tab bhi. Wo mana kare to order nahi banta aur koi use nahi jaata.
8. Cancel hua order apna paisa aur apne use lautata hai, ek baar.
9. Bahut si request ek hi pal me aayein tab bhi ye sab sahi rahe. Till ke kaam karte waqt order ke use gaye hue gine jaate hain.

## Aapko kya mila hai

| Naam | Kya hai |
|---|---|
| `{{coupons}}` | List, code se. Agle saal ke fest ki list alag hai |
| `{{take}}` | Paisa leta hai. 5,000 rupaye se zyada ho to `{{no}}` |
| `{{back}}` | Paisa lautata hai |

Till thoda samay leta hai, tab tak doosri requests chalti hain. Restart ke baad kuch rehna zaroori nahi.
