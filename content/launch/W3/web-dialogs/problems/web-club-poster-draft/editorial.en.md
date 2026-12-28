## The idea

The page has to know one thing: **is there text in the form that would be lost?** That need not be remembered, it can be asked at any moment by comparing the fields with the poster. The harder half is Escape. The browser has its own plans for that key, so we must take it over completely.

## Step by step

**1. Fill at the opening, compare when leaving.**

```js
function isChanged() {
  return titleField.value !== posterTitle.textContent || lineField.value !== posterLine.textContent;
}
```

Typing a text back makes this `false` again, all by itself. And as the fields are filled at every opening, a thrown away draft cannot come back.

**2. One way out for `Close` and Escape.**

```js
function leave() {
  if (isChanged()) ask.showModal();
  else editor.close();
}
```

The form is **not** closed before the question. The second dialog simply lies on top. When it closes, the browser puts the focus back where it was in the form.

**3. Take Escape over.** The usual advice is `preventDefault()` in the `cancel` event. Try it with real keys: type, then press Escape 8 times in a row. The question opens, closes, opens, and after a few presses the form itself is closed and the text is gone. Chrome lets a page refuse only so often. After that it wants a click or another key first, so that no page can lock people in. The answer is to stop the key itself, for both dialogs:

```js
document.addEventListener("keydown", (event) => {
  if (event.key !== "Escape" || !editor.open) return;
  event.preventDefault();
  if (ask.open) ask.close();
  else leave();
});
```

Why both? If the question is left to the browser, a later Escape can close the two dialogs together.

The `cancel` listener stays as a second guard, for the back gesture of a phone, which comes without a key.

**4. Save.** The form has `method="dialog"`, so it closes its dialog. The `submit` listener only writes the poster.

## Common mistakes

- **A flag that `input` sets to true.** It still asks when the text is the old one again. People learn to click such questions away.
- **Closing the form first, then asking.** `Keep writing` must open it again, and the focus jumps to the first field.
- **Testing Escape once.** Bugs of this kind live in the later presses.

## The whole solution

[[code-tabs]]
