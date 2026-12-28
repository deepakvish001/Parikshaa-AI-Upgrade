## The idea

The eye can glance at a bar whenever it likes. The ear cannot: each message takes time and stands in the way of something else. So there are two outputs with two speeds. **Draw every step, say only the marks.** The one thing to remember is the highest mark that this upload has already told.

## Step by step

**1. Draw in one place.**

```js
function draw(percent) {
  bar.value = percent;
  percentText.textContent = `${percent}%`;
}
```

`#percent` is not a live region, so it may change at each step without a sound. A `<progress>` has the role `progressbar` by itself, and a listener can go to it and ask for the value at any time.

**2. Turn the percent into a mark.** Parts have odd sizes, so the percent may never be exactly 50. Look for the last mark that is not above it:

```js
const mark = MARKS.findLast((one) => one <= percent) ?? 0;
```

From 15 to 60 this gives 50 at once. The mark 25 is skipped, because it is old news by now.

**3. Speak only when the mark is a new high.**

```js
if (mark <= told) return;
told = mark;
said.textContent = `${mark}% sent`;
```

This line does three jobs. Between two marks nothing is said. A mark is never told twice. And when a lost part takes the percent from 80 back to 45, the page keeps quiet until something new has happened.

**4. Let every upload have its own `told`.** It is declared inside the click handler, and the report function closes over it. A second upload gets a new `told`, with nothing to reset.

**5. The two endings.** Done is good news and goes to the polite region. A failure needs the person to act, so it goes to the alert, and `#said` is emptied so that no old `50% sent` stays beside it.

## Common mistakes

- **Making `#percent` the live region.** That is one message a part. In a real upload it is a hundred, and the reader is still at 12% when the file is done.
- **Testing `percent === 50`.** It works in the demo and misses the mark as soon as a part has another size.
- **Comparing only with the step before.** After 80, 45, 60 the mark 50 seems to be passed again.
- **One `told` for the whole page.** The second upload is silent until the end.

## The whole solution

[[code-tabs]]
