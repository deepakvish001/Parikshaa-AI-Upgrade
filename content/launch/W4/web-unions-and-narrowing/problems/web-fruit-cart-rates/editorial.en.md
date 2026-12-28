## The idea

`number | string` means: this value is one or the other, and you do not know which. You may do with it only what both allow. Both can be put in a template. Only a number can be divided. So ask what you hold, then use it.

## Step by step

**1. Read the error.** `The left-hand side of an arithmetic operation must be of type 'any', 'number', 'bigint' or an enum type` points at `price / 2`. It is long, but it says one thing: `price` may be a text. For Mango the page really did print `₹NaN`.

**2. Ask with `typeof`.** It gives the word `"string"` for every text and `"number"` for every number.

```ts
if (typeof price === "string") return price;
```

Inside that `if`, TypeScript knows that `price` is a `string`, so it may be returned as the function's text.

**3. Write the rest plainly.** The texts have left the function. Below that line `price` can only be a `number`, and `price / 2` has no error any more. Point at `price` with the mouse in both places: the type shown is different. Zero needs no line of its own, because half of `0` is `0`.

## Common mistakes

- **`Number(price)` and a test for `NaN`.** This asks "does it look like a number?", which is another question. The phone number `"5550142"` looks like one and gets a rupee sign.
- **`if (!price)`.** It is true for the number `0`, so free bananas turn into "ask at the cart".
- **`price as number`.** This changes no value. It only tells the compiler to be quiet, and `₹NaN` is still on the board.
- **`price: any`.** The page works today, but in this function no mistake will be reported tomorrow.

## The whole solution

[[code-tabs]]
