## The idea

A key press starts at the element that has the focus and goes up to `document`. One `keydown` listener there hears every key. It has three questions to answer: is someone typing, which key is it, and is `Shift` held down with it?

## Step by step

**1. Leave the text field alone.** `event.target` is the element with the focus:

```js
if (event.target === notes) return;
```

**2. Ask for `Shift` inside the arrow's own branch.** `event.key` is `"ArrowRight"` with and without `Shift`. Only `event.shiftKey` tells the two apart:

```js
if (event.key === "ArrowRight") goTo(event.shiftKey ? nextChapter() : current + 1);
```

**3. Stay inside the talk.** `goTo` holds the number between 0 and the last one, so no key needs its own test for the ends.

**4. Prevent only what you use.** The chain of tests ends with `else return;`. After it comes `event.preventDefault()`, so it is reached only by our keys. `End` no longer scrolls, and `Tab` still works.

**5. Leave the browser its own keys.** `event.ctrlKey`, `event.altKey` and `event.metaKey` (Cmd on a Mac) work like `shiftKey`. `Alt` + `ArrowLeft` goes back a page in many browsers, and `Ctrl` + `b` belongs to the browser or the system. The solution returns early for all three. The checks cannot press them; try it yourself.

## Common mistakes

- **Comparing with `"b"` alone.** With `Shift` or Caps Lock the key is `"B"`, and the screen stays bright. `toLowerCase()` covers both.
- **The plain arrow first.** `if (key === "ArrowRight")` is true with `Shift` too, so a later test for `Shift` is never reached. From slide 1 he lands on 2 instead of 5.
- **No look at the target.** Writing `baadal` in `Notes` turns the screen black, and the letter `b` is missing.
- **`preventDefault()` for every key.** `Tab` dies, and nobody reaches `Notes` with the keyboard.

## The whole solution

[[code-tabs]]
