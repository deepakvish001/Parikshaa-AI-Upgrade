## The idea

A function is a small machine: something goes in, something comes out. In TypeScript you write both on its first line. Then the compiler checks two sides at once: that callers put in the right things, and that the body gives back what the line promises.

## Step by step

**1. Say what goes in.** `Parameter 'metres' implicitly has an 'any' type` stands at `metres` in `bill.ts`. `any` means "no idea, everything is allowed". Give each parameter its type and these errors go away:

```ts
export function cost(metres: number, rate: number)
```

**2. Say what comes out.** Add `: number` after the closing bracket. Now a new error appears, inside the function: `Type 'string' is not assignable to type 'number'`. A text came out, a number was expected. That is good news, because it stands exactly where the bug is.

**3. Repair that line.** `toFixed(2)` turns a number into a text, `"250.00"`. Then `+` in `main.ts` joins it to the stitching: `250.0060`. `Math.round` keeps it a number:

```ts
return Math.round(metres * rate);
```

**4. Do the same for `line`.** A name and a length go in, a text comes out. Its body was right, so nothing else changes.

## Common mistakes

- **Promising `string` for `cost`.** That describes the bug instead of repairing it. The error moves to `main.ts`, where the total needs a number.
- **`metres: any`.** The error is silent, but nobody checks what goes in any more.
- **`Math.floor` or `Math.ceil`.** One always goes down, so 112.50 becomes 112. The other always goes up, so 214.20 becomes 215. The types cannot see this: a wrong number is still a number.

## The whole solution

[[code-tabs]]
