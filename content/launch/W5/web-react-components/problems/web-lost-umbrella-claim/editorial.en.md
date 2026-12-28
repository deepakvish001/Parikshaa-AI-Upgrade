## The idea

Two sides know whether the box is open: the page, in its state, and the browser, in the `<dialog>`. They must always say the same. When `open` changes, the component tells the browser. When the browser closes the box by itself, on `Escape`, the component tells the page.

## Step by step

**1. From the page to the browser.** `showModal()` is a command, so it goes into an effect that follows `open`:

```tsx
useEffect(() => {
  const dialog = box.current;
  if (!open || dialog === null) return;
  dialog.showModal();
  return () => dialog.close();
}, [open]);
```

React runs the returned function when `open` ends. The browser does the rest: the page behind takes no focus, the first field gets it, and `close()` gives it back to the button.

**2. From the browser to the page.** `<dialog onClose={onClose}>`. The `close` event comes after every closing, whoever did it.

**3. A new form each time.** `{open && <ClaimForm … />}` takes the form off the page when the box closes. The next opening makes a new one, with an empty field and no message. No line of code has to clean up.

**4. Where the focus goes after a claim.** The button is gone then, so the browser finds nothing to give the focus to. Remember the button before opening. If it is no longer on the page, use the heading:

```tsx
if (!opener?.isConnected) rest.current?.focus();
```

**5. An id for each box.** There are four boxes on the page. `useId()` gives each heading an id of its own.

## Common mistakes

- **The page is not told.** After `Escape` the page still thinks the umbrella is being claimed. Pressing `Claim` again sets the same value, so nothing changes and no box opens.
- **The form always stays.** Its state lives on in the closed box, and the next person sees the old name.
- **A fixed id, such as `claim-title`.** The browser takes the first element with that id, so each box is called `Claim: Black umbrella`.
- **No place for the focus after a claim.** A person with a keyboard starts again from the top of the page.
- **`autoFocus` alone.** React uses it when the field is made. The dialog is still closed at that moment, so it does nothing here. The field is simply the first thing in the box.

## The whole solution

[[code-tabs]]
