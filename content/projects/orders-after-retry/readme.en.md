The orders of a tiffin kitchen. A shopper taps **Order**, and the app gives this tap a key. When it hears no answer, it sends the same order with the same key again, as often as it needs to.

The code is `{{main}}`, and the bugs are in there. **You change `{{main}}` and nothing else.**

## What people say

1. "The app sent my order twice within a second. Two boxes came, and I paid for both."
2. "I am Aman. I ordered poha, and the answer was: 1 paratha. I have never ordered a paratha."
3. "I changed 2 parathas to 4 and sent it. The app said yes, and 2 came."
4. "The kitchen was closed when I first tried. It has been open for an hour, and the app still tells me that it is closed."
5. "You started the server anew at one o'clock. After that my order came a second time."

## What it must do

The header `x-shopper` says who asks, and `x-key` holds the key.

| Request | Right answer | Wrong answer |
|---|---|---|
| `POST /orders` with `item`, `count` | `201`, `order` (its id), `item`, `count`, `total` in rupees | `404` `no_such_item`, `409` `still_working`, `422` `key_used`, `503` `kitchen_closed` |
| `GET /orders` | `200`, `orders`: those of this shopper that were cooked, oldest first, each as above | |

The server itself refuses a request without a name, a key or a sensible order. `GET /kitchen` shows in `cooked` what the kitchen was given, and `POST /kitchen` opens and closes it with `open`.

## Rules

1. The same key with the same order is one order. The kitchen hears of it once, and every later answer is the first one: the same `201`, the same `order`.
2. If the first try is still at work, the second one does not wait. It gets `still_working`, and the app asks again.
3. A key belongs to its shopper. Two shoppers may use the same key, and neither notices.
4. The same key with another `item` or `count` is a mistake in the app: `key_used`. The first order stays as it is.
5. A try that failed leaves nothing behind. The next one with this key is a new try.
6. All of this still holds after the server was started anew.

## What you are given

| Call | What it does |
|---|---|
| `{{cook}}` | Hands an order to the kitchen. It takes a moment and cannot be called back. If the kitchen is closed, it says no |
| `{{run}}` | Runs one statement that writes to a SQLite file. Returns how many rows it changed |
| `{{all}}` | Runs one query and returns its rows |

The file outlives a restart. The table that is there is only a start: change it as you like.
