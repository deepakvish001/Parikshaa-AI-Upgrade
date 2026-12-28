## The idea

Two signs belong to HTML itself. `<` starts a tag and `&` starts a code. When you want to see them on the page, you write a code in their place. Such a code is called an **entity**. The browser reads the code, and the visitor sees the sign.

## Step by step

**1. The pointed marks.** `lt` is short for less than, `gt` for greater than:

```html
<p class="fish">Prawns &lt;peeled&gt; <strong>₹640</strong></p>
```

Only the marks of the text change. `<p>` and `<strong>` are real tags, so they stay.

**2. The and sign.** In `Fresh&not frozen` the browser saw `&not`, an old code for the sign `¬`, and showed that. With `&amp;` there is nothing to guess. `Crab & squid` looked right only because a space came after the sign. Tomorrow someone types it without the space, so make it a habit.

**3. The rupee.** Every sign has a number, and `₹` has 8377. `&#8377;` works from any keyboard. Typing `₹` is just as good, because the head of our page says `charset="utf-8"`, and that covers all the scripts of the world.

## Common mistakes

- **Round brackets in place of the marks.** The page is no longer broken, but it does not say what the board says.
- **`&8377;` without `#`.** The `#` says that a number follows. Without it the visitor reads the code.
- **`&amp;lt;`.** The `&` was changed twice, so the page shows `&lt;` and not `<`. Change each sign once.

## One more code

`&nbsp;` is a space at which the line may not break. In `1&nbsp;kg` the number and its unit always stay together. Use it for that, not to push things to the right.

## The whole solution

[[code-tabs]]
