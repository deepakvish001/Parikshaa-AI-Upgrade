## The idea

Every value in the query is text. `"false"` is a text with five letters, and any text that is not empty counts as true. So `if (veg)` is right for `veg=true` and exactly wrong for `veg=false`.

The second idea is the order of the work: first judge all the values, then filter. Mixed together, one bad value can slip through unseen.

## Step by step

**1. Judge each value while it is still text.** There are three rules: one of two words, digits alone, not empty. `undefined` passes each of them, because a missing filter is no fault.

A filter given twice arrives as a list. A list is not in `[undefined, "true", "false"]`. For the price, the test turns it into `"900,900"`, and the comma fails. Only `area` must ask with `typeof`.

**2. Answer `400` before looking at any plan.** Now it does not matter what the other filters leave.

**3. Filter once, with one line for each filter.** Every line reads the same way: not given, or it fits. `veg === "true"` makes a real `true` or `false` from the text, and `&&` joins the lines.

## Common mistakes

- **`Boolean(req.query.veg)`** gives `true` for `"false"` as well.
- **`Number(maxPrice)`, then `if (maxPrice)`.** The text `"0"` counts as true, but the number `0` does not. The filter gets lost, and the customer who wants to pay nothing sees plans for 3600 rupees. Ask `=== undefined`.
- **`Number.isNaN(Number(maxPrice))` as the test.** `Number("")` is `0` and `Number("2.5")` is a number, so both get through.
- **An early `return res.json([])`** when no plan is left. The filters after it are never judged.

## The whole solution

[[code-tabs]]

With many filters, people at work describe the good values in one place with a package such as `zod`.
