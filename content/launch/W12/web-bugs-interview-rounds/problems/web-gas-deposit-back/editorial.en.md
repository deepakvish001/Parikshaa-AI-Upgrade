## What I saw first

The screen names a receipt, so I read it: receipt 41 is Mrs Pinto's, of 9 March 2024, for **MG-1184**. That was a third cylinder. The answer `409` is true about her and false about what she brought.

Then I asked what she has and Anil Naik has not. Both have three cylinders and no open bill. She has an earlier receipt.

## Where the first bug was

`returns.js` asked about the owner, not the thing:

```js
const [earlier] = receiptsOf(connection.consumerNo);
if (earlier) return refuse(409, ...);
```

Whoever brings all cylinders on one day never meets it. The question must be: does an earlier receipt name one of **these** cylinders?

```js
receiptsOf(connection.consumerNo).find((receipt) => receipt.serials.some((serial) => serials.includes(serial)))
```

## What I asked next

Now the answer is `201`, and here one is tempted to write "done". But this road has just been opened: no second return has ever come past that line. So I walked it to the end with the deposits worked out by hand. 1,700 + 2,200 is 3,900. The receipt said 5,150. The difference is 1,250, the deposit of MG-1184, which went back in 2024.

## Where the second bug was

```js
const deposit = depositPaid(connection) - total(staying);
```

"All that was ever paid, less what stays with the customer" is right as long as nothing has come back before. The first bug made sure of just that, and so it hid the second one. The simple sum has no such condition:

```js
const deposit = total(connection.cylinders.filter((cylinder) => serials.includes(cylinder.serial)));
```

`depositHeld(connection) - total(staying)` is right too.

## Why the smaller repairs are not enough

- **Only the refusal**: Mrs Pinto goes home happy, with 1,250 rupees too many.
- **No refusal at all**: the same cylinder can be sold to us every day.
- **Refusing only if all of them are old** lets one old serial slip in among the new.
- **Taking off what earlier receipts paid**: fits Mrs Pinto and fails for Cafe Zuari. Of its earlier deposit of 1,700, bills of 600 were kept back, so receipt 47 paid only 1,100.

## How to see it sooner

When you open a road that was closed, nobody has tested what lies behind it. Follow the same request to its last effect: the answer, the account, the sum of the receipts. And work out the right number by hand *before* you look at the one on the screen.

## The whole solution

[[code-tabs]]
