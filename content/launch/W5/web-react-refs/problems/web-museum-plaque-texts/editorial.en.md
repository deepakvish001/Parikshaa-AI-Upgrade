## The idea

Whether a text is cut depends on the width, the font and its size, not on the text alone. So do not guess: measure. An element with hidden overflow knows two heights. `clientHeight` is what you see, `scrollHeight` is what the whole content needs. If the second is larger, something is cut.

For that you need the element itself, and that is what a ref gives you.

## Step by step

**1. Measure, and watch.** A `ResizeObserver` calls its function once at the start and then each time the element changes its size. It does not matter why: a narrower window, larger letters, another layout.

```jsx
function watch(paragraph) {
  const observer = new ResizeObserver(() => setCut(paragraph.scrollHeight > paragraph.clientHeight));
  observer.observe(paragraph);
  return () => observer.disconnect();
}
```

**2. Give the function as the ref.** React calls it with the element, and calls the function it returned when the element is let go. Set up and clean up stand together.

```jsx
<p className={open ? "plaque-text" : "plaque-text held"} ref={open ? null : watch}>{text}</p>
```

**3. Measure only what is closed.** An open text has all the height it wants, so both numbers are equal. Measuring it would say "not cut", and the button to close it would go. With `null` as the ref nobody watches an open plaque.

**4. Show the button** when `open || cut`.

`watch` is a new function on each draw, so React lets the old watcher go and starts a new one. For a few plaques that costs nothing you would notice.

## The line that lets go

Leave out `return () => observer.disconnect()` and the page breaks at the first change. A ref function that returns nothing is called once more with `null` when its element is let go, and nobody can observe `null`. An `if (paragraph === null) return;` would silence that, and hide the real fault: the old watcher was never told to stop. No check can see that. So keep to the habit: what you start in a ref, you stop in what it returns, also when **Hide Room 1** takes the whole plaque away.

## Common mistakes

- **`text.length > 250`.** Right on your laptop, wrong on a phone, wrong again with larger letters.
- **Measuring once.** The answer is true for the first width only.
- **Listening to the window's `resize`.** Large text changes the paragraph, not the window.
- **Measuring an open plaque.** `Show less` disappears at the moment it is needed.
- **Not measuring at the moment of closing.** If the page became wider while the plaque was open, the old answer is still there. Here the watcher starts afresh when the plaque closes, and so it measures.

## The whole solution

[[code-tabs]]
