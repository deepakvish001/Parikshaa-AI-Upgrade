## The idea

`showModal()` blocks everything outside the dialog, without exception. Here one part must stay alive, so we build the block by hand. It has two halves that people often mix up: **what cannot be reached**, and **where the Tab key goes**. Each needs its own few lines.

## Step by step

**1. Name what is behind.** Everything but the panel and `#help`:

```js
const behind = document.querySelectorAll("main, footer, .top > :not(#help)");
```

The top bar cannot be taken as a whole, because the guard button lives in it. So we take its other children.

**2. Put those parts out of reach.** The `inert` property does it for a part and all that is inside it: no click, no focus, not read out. It stays in sight.

```js
for (const part of behind) part.inert = true;
round[0].focus();
```

When closing, the order matters. First `inert = false`, then `openedBy.focus()`. The other way round the focus call does nothing, and the focus is lost.

**3. Close the round.** With `inert` alone, Tab after `Close` would leave the page, for the browser's own buttons. So a list says the order, and the script walks along it:

```js
const step = event.shiftKey ? -1 : 1;
const at = round.indexOf(document.activeElement);
round[(at + step + round.length) % round.length].focus();
```

`%` leads from the last to the first, and `+ round.length` keeps the number from going below 0. `preventDefault()` stops the browser's own step, or the focus would move twice.

**4. Listen for keys on the document.** The guard button is not inside the panel. An Escape pressed there never passes the panel, but it does reach the document.

One more detail stands in the HTML: the panel has `role="dialog"` but no `aria-modal="true"`. That attribute tells a screen reader that nothing outside can be used, and for the guard button this would be a lie.

## Common mistakes

- **Holding only the Tab key.** A mouse, a finger or a screen reader still gets to the list behind. The darker colour stops nobody.
- **Forgetting the small things**, here `Timetable` in the top bar. Ask what each child of `<body>` holds.
- **A round inside the panel only.** The guard button can then be clicked, but a keyboard user never gets there.

## The whole solution

[[code-tabs]]
