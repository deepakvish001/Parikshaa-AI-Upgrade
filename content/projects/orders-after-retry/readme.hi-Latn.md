Ek tiffin kitchen ke order. Shopper **Order** dabata hai, aur app is tap ko ek key deti hai. Jawab na sunai de to app wahi order usi key ke saath phir bhejti hai, jitni baar zaroorat ho.

Code `{{main}}` hai, aur bug usi me hain. **Aap sirf `{{main}}` badalte ho, aur kuch nahi.**

## Log kya kehte hain

1. "App ne ek second ke andar mera order do baar bheja. Do dabbe aaye, aur paise bhi do ke gaye."
2. "Main Aman hoon. Maine poha maanga, aur jawab aaya: 1 paratha. Maine paratha kabhi order kiya hi nahi."
3. "Maine 2 parathe ko 4 kiya aur bheja. App ne haan kaha, aur 2 aaye."
4. "Pehli koshish par kitchen band thi. Ek ghante se khuli hai, aur app ab bhi kehti hai ki band hai."
5. "Ek baje aapne server naye sire se shuru kiya. Uske baad mera order doosri baar aaya."

## Ise kya karna hai

Header `x-shopper` batata hai kaun maang raha hai, aur `x-key` me key hai.

| Request | Sahi jawab | Galat ho to |
|---|---|---|
| `POST /orders`, `item`, `count` ke saath | `201`, `order` (uski id), `item`, `count`, `total` rupaye me | `404` `no_such_item`, `409` `still_working`, `422` `key_used`, `503` `kitchen_closed` |
| `GET /orders` | `200`, `orders`: is shopper ke jo pak chuke, sabse purana pehle, har ek upar jaisa | |

Bina naam, bina key ya bematlab order wali request ko server khud mana karta hai. `GET /kitchen` `cooked` me dikhata hai ki kitchen ko kya mila, aur `POST /kitchen` use `open` se kholta aur band karta hai.

## Niyam

1. Wahi key, wahi order, matlab ek hi order. Kitchen use ek baar sunti hai, aur baad ka har jawab pehle wala hi hai: wahi `201`, wahi `order`.
2. Pehli koshish abhi chal rahi ho to doosri rukti nahi. Use `still_working` milta hai, aur app phir poochhti hai.
3. Key apne shopper ki hai. Do shopper ek hi key use kar sakte hain, aur kisi ko pata nahi chalta.
4. Wahi key doosre `item` ya `count` ke saath app ki galti hai: `key_used`. Pehla order jaisa hai waisa rehta hai.
5. Jo koshish fail hui wo peeche kuch nahi chhodti. Is key ke saath agli ek nayi koshish hai.
6. Server naye sire se shuru ho tab bhi ye sab sahi rehta hai.

## Aapko kya mila hai

| Call | Kya karta hai |
|---|---|
| `{{cook}}` | Order kitchen ko deta hai. Thoda samay leta hai aur wapas nahi bulaya ja sakta. Kitchen band ho to mana karta hai |
| `{{run}}` | SQLite file me likhne wala ek statement chalata hai. Batata hai kitni rows badli |
| `{{all}}` | Ek query chalata hai aur uski rows lautata hai |

File restart ke baad bhi rehti hai. Jo table hai wo sirf shuruaat hai: jaise chaho badlo.
