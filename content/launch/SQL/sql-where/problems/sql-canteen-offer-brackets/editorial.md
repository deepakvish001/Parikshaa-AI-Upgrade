## Problem

**Show the item and price of every snack or drink that costs 30 or less and is in stock.**

In the sample, Samosa (15) and Lassi (25) qualify. Cold coffee costs 45, and Thali and Upma are meals.

## Understand The Problem

There are three rules and all must hold. Only the first rule has a choice inside it: snack or drink.

> **Note:** SQL works out `AND` before `OR`, just as multiplication comes before addition. Without brackets, `a OR b AND c` means `a OR (b AND c)`.

## Coming Up With The Solution

Picture a paneer roll: a snack, price 55, in stock. It must not be on the offer. Now read the query without brackets: "snack, or (drink and cheap and in stock)". The roll is a snack, so it gets in.

**Why this example?** A costly snack is the row that shows where the brackets belong. A costly drink would be rejected even by the broken query.

## Writing The Solution

Wrap the category choice in brackets, then add the price and stock conditions with `AND`. `IN ('snack', 'drink')` needs no extra brackets.

[[code-tabs]]

## Testing / Reflection

Test the edges: price 30 is in, 31 is out, and price 0 is in. A sweet is never on the offer, so list the categories you want instead of removing only meals.

**Time complexity:** every row is checked once, `O(n)`.

**Common mistakes:** missing brackets around `OR`, using `<` for "30 or less", and writing `category <> 'meal'`.
