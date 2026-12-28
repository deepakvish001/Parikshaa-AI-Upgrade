Ganga Laundry now takes sweaters too, and `rates.ts` has the new rates. `slip.ts` still has names and rates typed by hand last winter, so the slip says `₹NaN`. **Mend `slip.ts`.** The other files are fixed.

- `services` is the list `wash`, `iron`, `wash and iron`, in this order.
- `Service` is one of the names in that list.
- `Garment` is one of the names in `rates`. A garment added there must be known here at once, so **no garment's name** may stand in `slip.ts`.
- `makeSlip(lines, service)` gives one row for each line, in order, with its `amount`. A line with `0` pieces is left out. A free garment stays, with the amount `0`.

The rate is for a wash. Ironing one piece costs half of it, rounded **up** to a rupee. `wash and iron` is both added.

`rules.ts` holds calls that must be refused, each under `@ts-expect-error`. If your types let one through, that comment is itself an error, and Submit does not pass with a type error. In `slip.ts` use no `any`, and no `as` other than `as const`.

**Example.** For `wash` the slip reads `3 x shirt: ₹45`, `2 x sweater: ₹90`, `4 x handkerchief: free`, and `To pay: ₹135`. For `wash and iron` a shirt is ₹23, so three are ₹69.
