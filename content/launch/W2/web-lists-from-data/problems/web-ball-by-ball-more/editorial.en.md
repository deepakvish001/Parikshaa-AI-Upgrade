## The idea

Remember one number: how many lines may be shown, in `limit`. The button makes it bigger, the filter sets it back, and `render` works out the lines, the button and the empty line from it. The focus is the one thing `render` cannot know, so the click takes care of it.

## Step by step

**1. Filter, then cut.** `chosen.slice(0, limit)` always starts at 0, so older lines keep their place. A `limit` past the end does no harm.

**2. Count what is left.**

```js
const left = chosen.length - limit;
more.textContent = `Show ${Math.min(left, STEP)} more`;
more.hidden = left <= 0;
```

With 23 balls and 20 lines, `left` is 3. After the next click it is -2, so the button hides.

**3. Move the focus.** Keep the old `limit` before you change it. It is also the place of the first new line, because places count from 0:

```js
const firstNew = limit;
limit += STEP;
render();
balls.children[firstNew].focus();
```

An `<li>` takes the focus only with a `tabindex`. The value `-1` allows `focus()` but adds no stop for the Tab key.

## Common mistakes

- **The filter keeps the count.** After two clicks `limit` is 15, so all 8 boundaries come at once.
- **A fixed `Show 5 more`.** At the end it promises five lines and brings three.
- **The focus is left alone.** The last click hides the button that has the focus. The browser drops it, and the person must find the place again.
- **`left < 0`.** There are exactly 5 wickets, so `left` is 0 and the page offers `Show 0 more`.

## The whole solution

[[code-tabs]]
