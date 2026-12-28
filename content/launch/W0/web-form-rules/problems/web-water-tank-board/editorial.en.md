## The idea

Three things on this page look alike, because each one shows a number. But they mean different things. A tank has a level that goes up and down: that is a `<meter>`. Cleaning moves from start to end: that is `<progress>`. The cost is worked out from other fields: that is an `<output>`. When you choose by meaning, a screen reader says the right thing and the browser picks the colour.

## Step by step

**1. The level of a tank.**

```html
<meter id="tank-a" min="0" max="40" low="10" high="25" optimum="40" value="32">32 of 40 thousand litres</meter>
```

`low` and `high` cut the scale into three parts. `optimum` says in which part the best value lies. Here it lies in the top part, so 32 is good, 18 would be a warning, and 7 is an alarm. For the electricity of a house, a small `optimum` would turn this around.

**2. Work with a known share.** `<progress>` has only `value` and `max`. It always starts at 0:

```html
<progress id="cleaning" max="5" value="3">3 of 5 steps done</progress>
```

**3. Work with an unknown share.** Leave `value` out. The browser then shows a bar that says "busy", and no amount.

**4. The result.** `for` holds the ids of the fields it comes from, with a space between them:

```html
<output id="cost" for="tankers rate"></output>
```

The script changes the text in it. A screen reader can then say the new total by itself, because an `<output>` is a live region.

**5. The names.** `<label for="…">` works for all three elements, as it does for an `<input>`. That is why the `id` matters.

## Common mistakes

- **`<progress>` for a tank.** A tank is not work that will be finished. The element also has no `low` and `high`, so a level of 7 looks as calm as 32.
- **`value="0"` for unknown work.** Zero means "not started". Unknown means no `value`.
- **No `optimum`.** Then the browser takes the middle of the scale as the best. That is 20, so a tank with 32 gets the warning colour.
- **`max` left out.** Its default is 1, so a `value` of 32 becomes 1 and the bar looks full.

## The whole solution

[[code-tabs]]
