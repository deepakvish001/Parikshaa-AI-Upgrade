## The idea

A server component and a client component run on two different machines. The props between them are packed on the server, sent, and unpacked in the browser. So a prop must be something that can be packed.

| Can be handed over | Cannot |
|---|---|
| text, numbers, `true`, `null` | a function |
| lists and plain objects | an object of your own class |
| `Date`, `Map`, `Set` | |
| finished JSX | |

A function is code. Sending its result is easy, sending the code itself is not. That is why React stops with an error. Notice that the `Set` of offers was never the trouble.

## Step by step

**1. Read the log.** It shows the props, and marks the guilty one: `label: function`. The rest may stay.

**2. Ask who needs the function.** The list does, each time the choice changes. It can simply import it:

```tsx
import { priceLabel, type Unit } from "@/lib/price";
```

Code crosses over by `import`, data crosses over by props. `lib/price.ts` holds no secret and needs nothing from the server, so it may go into the browser's script.

**3. Take the prop away** in the page, in the type and in the component.

There is a second good way: the page calls `priceLabel` itself and hands over both texts for each cloth, `metre` and `saree`. The browser then gets no code for prices at all. This is nice when the function is big or needs a secret.

## Common mistakes

- **`"use client"` at the top of the page.** Then the page is for the browser too, and it may not take data from `lib/cloths.ts`. The site does not build.
- **`Object.keys(offers)` or `JSON.stringify(offers)`.** Someone turns the `Set` into "plain data" that way and gets an empty list or `{}`. The page works, but all the offers are gone. Hand over the `Set` as it is, or `[...offers]`.
- **Only the metre label is made on the server.** The choice then changes nothing.
- **A copy of the sum in the component.** With `Math.floor` the ikat is ₹4,647 in place of ₹4,648. One rule should live in one place.
- **`"use server"` in the function**, as the long form of the error proposes. That makes a call over the network out of it. It is for saving a form, not for writing a price.

[[code-tabs]]
