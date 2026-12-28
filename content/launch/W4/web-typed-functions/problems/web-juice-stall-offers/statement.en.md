Raju's juice stall has a slate of offers. Each has a name and a function, `bill`, that works out what to pay. The page shows the cheapest. **In `bill.ts`, write the type `BillRule` and the function `bestOffer`.** Other files are fixed.

A type for a function looks like this: `(name: string) => boolean`. In brackets is what the function gets, after the arrow what it gives back.

**`BillRule`** gets the price of one glass, the number of glasses, and whether it is before noon, in this order. It gives the bill, a number. In `offers.ts` some offers use all three, some do not.

**`bestOffer(offers, price, glasses, beforeNoon)`** gives the name of the best offer and what to pay:

- The smallest bill wins. If two are equal, the one earlier in `offers` wins.
- A bill below ₹0 counts as ₹0, also when comparing.
- If no offer is smaller than price times glasses, give the name `Full price` and that amount.

`rules.ts` holds lines the types must refuse, each under `@ts-expect-error`. A line that gets through is an error, and Submit fails. Do not use `any` or `as` in `bill.ts`.

**Example.** Sugarcane is ₹20. On a weekday afternoon, 4 glasses give `Every 4th glass free` and `₹60`. With 3 glasses no offer helps: `Full price`, `₹60`.
