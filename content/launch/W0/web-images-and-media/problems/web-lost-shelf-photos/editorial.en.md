## The idea

A picture speaks to people who see it. For everyone else, the `alt` speaks in its place: a screen reader reads it aloud, and the browser shows it when the file does not load.

So do not ask "what is in this picture?". Ask **"why is this picture here?"** On this page the answer is: so that the owner knows the thing. The `alt` must do the same job.

## Step by step

**1. Name the thing.** `Umbrella` comes first, or close to it. Now the listener knows whether to go on.

**2. Add what sets it apart.** Many students have an umbrella. A blue one with a wooden handle belongs to one of them:

```html
<img src="umbrella.svg" width="240" height="240" alt="Blue umbrella with a curved wooden handle">
```

**3. Stop there.** The shine on the cloth helps nobody. One short phrase is enough for most pictures.

**4. Do the same for the others.** For the tiffin it is the sticker, for the ring the number of keys, for the cap the pompom.

## Common mistakes

- **The file name.** `umbrella.svg` is a name for the computer.
- **"Photo of …".** Most screen readers already say that it is an image. The listener then hears it twice, four times on one page.
- **One word.** `Keys` is true, and useless on a lost and found shelf.
- **`title` in place of `alt`.** It is a small box for the mouse. It does not take the place of an `alt`.
- **No `alt` at all.** Some screen readers then read out the file name.

The same photo in a shop would need another `alt`, perhaps with the size. The right words depend on the page.

## The whole solution

[[code-tabs]]
