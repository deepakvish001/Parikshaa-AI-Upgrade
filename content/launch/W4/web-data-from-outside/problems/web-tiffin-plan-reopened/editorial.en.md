## The idea

`localStorage` feels like your own variable, but it is outside data. It was written by an older version of your page, by a tab that closed too early, or by somebody in the developer tools. Your types describe today's code, not last year's. So the saved text gets the same care as a text from a stranger, and one more question: is it a shape we used to write?

## Step by step

**1. Count the openings.** There are four: new, back, brought over, broken. Each has a plan and a sentence. If `read` always returns one of the four, the rest of the page never meets a missing plan.

**2. Ask for each shape by itself.** `isPlan` asks for this year's shape, down to every day in the list. `isLastYears` asks for the old one. Neither knows of the other, so next year's change adds a third function and touches nothing else.

**3. Remake the old plan.** The days were one text. Go through `week` rather than through the text:

```ts
week.filter((day) => names.includes(day))
```

The order is right, a day written twice appears once, a name nobody knows is gone, and the result is a `Day[]` without any promise from you.

**4. Keep before you write.** The raw text goes to `tiffin-plan-broken` first. After that the usual plan may take its place. Someone can still look at what the person had.

**5. Save the remade plan at once.** Next time the page finds this year's shape, and the old code path is needed only once per person.

## Common mistakes

- **Catching only the broken text.** `null`, `[]` and a plan with `"2"` tiffins all parse without an error. `catch` never sees them.
- **Saving first, setting aside second.** Then the text set aside is the usual plan, and the person's own is gone.
- **`||` for a missing number.** `0` tiffins is a pause. `|| 1` starts the cook again.
- **`saved as Plan`.** Last year's `"Mon, Wed, Fri"` has a `length` and an `includes` too, so nothing crashes. The page just counts 13 days.

## The whole solution

[[code-tabs]]
