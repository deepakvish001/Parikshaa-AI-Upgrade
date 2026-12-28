## The idea

There are five ways out of the field, and each has two answers: is the price saved, and where is the focus after it? Two functions hold those answers, `save` and `close`. The keys, the blur and Cancel only choose between them.

## Step by step

**1. Open with today's price.** `open` copies `price` into `text` on each press, so the field is right after an evening cut too. `autoFocus` puts the caret in when the field appears.

**2. Save or refuse.**

```jsx
const next = Number(text);
if (!Number.isInteger(next) || next < 1 || next > 999) {
  setRefused(true);
  return;
}
if (next !== price) onSave(next);
close(withFocus);
```

**3. Give the focus back.** After Enter, Escape and Cancel `takesFocus` is true, and the button returns with `autoFocus={takesFocus}`. After Tab it is false, so the next tag keeps the focus.

**4. Let Cancel come in time.** A press leaves the field first, and only then clicks. `preventDefault` on `mousedown` keeps the focus in the field. `tabIndex={-1}` lets Tab pass by: on the keyboard Escape does this job.

## Common mistakes

- **Escape with `blur()`.** Leaving saves. The handler still sees the old `text`, so `99` is saved.
- **Cancel with only `onClick`.** The blur has saved the price before the click comes.
- **Enter without `preventDefault`.** The focus is on the button while the key is still down. The rest of the same press clicks it, and the tag opens again.
- **No way back for the focus.** The field is gone, and a keyboard user has lost her place.

## The whole solution

[[code-tabs]]
