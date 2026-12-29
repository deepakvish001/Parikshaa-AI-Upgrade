Ek college canteen ka wallet. Student paise daalte hain, kharidte hain, aur cheez lauta bhi sakte hain.

Code `{{main}}` me hai, aur chhoti file `{{money}}` rupaye ko paise me badalti hai. **Chaar bug inhi do files me hain.** Server aur printer sahi hain.

## Log kya kehte hain

1. "Maine 8.20 daale aur 8.19 dikhta hai. Aur shaam tak app aur khaate me ek rupaye ka farak aa jaata hai."
2. "Phone atak gaya, to usne mera tap dobara bhej diya. Do thali ke paise gaye, khaayi ek." Aur office se: "Balance minus 50 rupaye kaise ho sakta hai?"
3. "Maine chai 12 me li. Phir daam 20 ho gaya, maine chai lautayi, aur 20 mile." Agli wali ko diye hue se kam mile.
4. "Main naya hoon. Paise daale, aur mera page khaali hai."

## Ise kya karna hai

Paisa rupaye me ek text hai, point ke baad do ank: `"15.50"`.

| Request | Sahi jawab | Galat ho to |
|---|---|---|
| `POST /menu`, `item`, `price` ke saath | `200`, `item`, `price` | |
| `POST /topups`, `student`, `amount` ke saath | `200`, `student`, `balance` | |
| `POST /sales`, `student`, `item`, `count`, `tap` ke saath | `201`, `sale` (uski id), `paid`, `balance` | `404` `no_such_item`, `402` `too_little_money` |
| `POST /sales/:id/refund` | `200`, `sale`, `back`, `balance` | `404` `no_such_sale`, `409` `already_refunded` |
| `GET /students/:name` | `200`, `student`, `balance`, `spent`, `sales`: har ek me `sale`, `item`, `count`, `paid` | |
| `GET /day` | `200`, `total`: aaj kitna bika | |

## Niyam

1. Ek bhi paisa na khota hai, na apne aap banta hai.
2. Phone Buy ke har tap ko ek naam deta hai, `tap`. Jawab na sunai de to wahi `tap` phir bhejta hai. Wahi `tap` matlab ek hi bikri: uska har jawab pehle wala hi hai, tab bhi jab do ek hi pal me aayein.
3. Balance 0 se neeche kabhi nahi jaata. Student aakhri paise tak kharch kar sakta hai.
4. Jo tap mana hua use phir bheja ja sakta hai, jaise paise daalne ke baad.
5. Refund utna hi lautata hai jitna us bikri ke liye diya gaya tha, menu aaj kuch bhi kahe.
6. Jo lauta diya wo ab `sales`, `spent` ya `total` me nahi hai.
7. Jis student ne kuch nahi kharida uska bhi page hai: `spent` `"0.00"` hai aur `sales` khaali list. Jo naam abhi tak kisi ne use nahi kiya uska bhi, `balance` `"0.00"` ke saath.
8. Menu ki cheez par Buy ka har tap `{{log}}` se likha jaata hai. Printer thoda samay leta hai, aur jab tak aapka code uska intezaar karta hai, doosri requests chalti rehti hain.
