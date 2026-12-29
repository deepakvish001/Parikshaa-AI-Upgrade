The wallet of a college canteen. Students put money in, buy, and may give a thing back.

The code is in `{{main}}`, and the small file `{{money}}` turns rupees into paise. **Four bugs are in these two files.** The server and the printer are right.

## What people say

1. "I put in 8.20 and it shows 8.19. And by the evening the app and the book are a rupee apart."
2. "The phone hung, so it sent my tap again. I paid for two thalis and ate one." And from the office: "How can a balance be minus 50 rupees?"
3. "I bought chai for 12. Then the price went to 20, I gave the chai back, and got 20." The next one got less than she had paid.
4. "I am new. I put money in, and my page is blank."

## What it must do

Money is a text in rupees with two digits after the point: `"15.50"`.

| Request | Right answer | Wrong answer |
|---|---|---|
| `POST /menu` with `item`, `price` | `200`, `item`, `price` | |
| `POST /topups` with `student`, `amount` | `200`, `student`, `balance` | |
| `POST /sales` with `student`, `item`, `count`, `tap` | `201`, `sale` (its id), `paid`, `balance` | `404` `no_such_item`, `402` `too_little_money` |
| `POST /sales/:id/refund` | `200`, `sale`, `back`, `balance` | `404` `no_such_sale`, `409` `already_refunded` |
| `GET /students/:name` | `200`, `student`, `balance`, `spent`, `sales`: each with `sale`, `item`, `count`, `paid` | |
| `GET /day` | `200`, `total`: what was sold today | |

## Rules

1. No paisa is lost or made.
2. The phone gives each tap on Buy a name, `tap`. When it hears no answer it sends the same `tap` again. The same `tap` is one sale: every answer to it is the first one, also when two come in the same moment.
3. A balance never goes below 0. A student may spend it to the last paisa.
4. A tap that was refused may be sent again, for example after a top-up.
5. A refund gives back exactly what was paid for that sale, whatever the menu says today.
6. What was given back is no longer in `sales`, `spent` or `total`.
7. A student who has bought nothing has a page as well: `spent` is `"0.00"` and `sales` is an empty list. So has a name nobody has used yet, with a `balance` of `"0.00"`.
8. Every tap on Buy for a thing on the menu is written down with `{{log}}`. The printer takes a moment, and while your code waits for it, other requests run.
