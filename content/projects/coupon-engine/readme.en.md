The coupons of a fest shop. A student brings a bill and up to two codes, asks what it costs, and pays.

The server, the list `coupons.json` and the till are written. **You change `{{main}}` and nothing else.**

## What it must do

All money is in whole paise: `45000` is 450 rupees.

| Request | Right answer | Wrong answer |
|---|---|---|
| `POST /quotes` with `student`, `bill`, `codes` (a list) | `200`, `bill`, `off`, `pay`, `coupons`: each with `code`, `off` | see rule 6 |
| `POST /orders` with the same | `201`, `order` (its id) and all that a quote has | see rule 6, and `402` `till_refused` |
| `POST /orders/:id/cancel` | `200`, `order`, `back`: what was paid | `404` `no_such_order`, `409` `cancelled_already` |
| `GET /coupons/:code` | `200`, `code`, `left`: how many uses are left | `404` `no_such_coupon` |

## Rules

1. A `percent` coupon takes `percent` of what is still to pay, rounded down to a whole paisa, and never more than `cap` (`{{nothing}}`: no cap). A `flat` one takes `flat` paise. No coupon takes more than what is still to pay.
2. Percent coupons go first, then flat ones. Two of one kind go in the order of the alphabet. `coupons` in the answer stands in this order.
3. `min` is held against the whole `bill`, before any coupon.
4. Each student uses a coupon once, and all students together use it `uses` times.
5. A quote uses nothing, but it is refused for the same reasons as an order.
6. The first of these that is true is the answer: more than two codes, `422` `too_many_coupons`; a code that is not in the list, `404` `no_such_coupon`; two codes that are the same or not both marked `together`, `422` `not_together`; a bill under a `min`, `422` `below_minimum`; a coupon this student has used, `409` `used_already`; a coupon with no use left, `409` `used_up`.
7. The till takes `pay` for every order, also when it is 0. If it refuses, there is no order and no use is gone.
8. A cancelled order gives its money and its uses back, once.
9. All this holds too when many requests come in the same moment. While the till works on an order, its uses count as gone.

## What you are given

| Name | What it is |
|---|---|
| `{{coupons}}` | The list, by code. Next year's fest has another one |
| `{{take}}` | Takes money. `{{no}}` when it is more than 5,000 rupees |
| `{{back}}` | Gives money back |

The till takes a moment, and other requests run meanwhile. Nothing has to outlive a restart.
