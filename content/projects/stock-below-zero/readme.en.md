The orders of a hostel shop. A customer sends a cart, and the shop holds these things for 10 minutes. Whoever pays in time gets them.

The code is `{{main}}`, and the bugs are in there. **You change `{{main}}` and nothing else.**

## What people say

1. "There was one lamp left. My friend and I tapped at the same time, and we both got it. In the shop there was one."
2. "I put 2 lamps into the cart, and later 2 more. You had 3 and said yes." The shopkeeper: "Since then I have minus 1 lamp."
3. "I pressed Cancel twice, because the phone was slow." The shopkeeper: "And now the screen shows more pens than I ever bought."
4. "Many fill a cart and never pay. By noon the screen says 0, and my shelf is full. A card that the bank refuses does the same."
5. "I tapped Pay twice, and my bank shows two payments."

## What it must do

| Request | Right answer | Wrong answer |
|---|---|---|
| `POST /holds` with `cart`, a list of `item` and `count` | `201`, `hold` (its id), `state` | `404` `no_such_item`, `409` `not_enough` |
| `GET /holds/:id` | `200`, `hold`, `state` | `404` `no_such_hold` |
| `POST /holds/:id/pay` with `card` | `200`, `hold`, `state` | `404` `no_such_hold`, `409` `not_open`, `402` `payment_failed` |
| `POST /holds/:id/cancel` | `200`, `hold`, `state` | `404` `no_such_hold`, `409` `not_open` |

The server itself answers `GET /items/:item` with `item` and `free`, `GET /charges` with what the bank took, and a senseless cart with `400` `bad_cart`.

## Rules

1. What is held or sold is not `free`, and `free` never goes below 0.
2. A cart is held whole or not at all. If an item stands in it twice, both lines count together.
3. `no_such_item` and `not_enough` also say which `item`: the first line of the cart that does not work. An unknown item is named before one that is short.
4. A hold is `open`, and then exactly one of these: `paid`, `cancelled`, `failed` (the bank said no) or `ended` (10 minutes have passed).
5. Only an open hold can be paid or cancelled. If two requests for it come in the same moment, one is done and the other gets `not_open`.
6. If it is not paid, its things are free again, once.

## What you are given

| Call | What it does |
|---|---|
| `{{read}}` | How many are free, or nothing for an unknown item |
| `{{write}}` | Sets how many are free |
| `{{change}}` | Adds and takes in one step, all or nothing. Says which item is short, if one is |
| `{{charge}}` | Takes the money, or says no. It cannot be called back |

Each of these takes a moment, and other requests run meanwhile. The server calls `sweep` whenever the clock has moved.
