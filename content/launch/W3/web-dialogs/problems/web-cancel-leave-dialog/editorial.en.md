## The idea

There are three leaves but only one dialog. So the script has to **remember who asked**: the row whose button was clicked. Everything else is about the focus. It must go into the dialog, and when the dialog closes it must land in a place that makes sense.

## Step by step

**1. Open and remember.**

```js
let asked = null;

function ask(row) {
  asked = row;
  what.textContent = row.querySelector(".what").textContent;
  dialog.showModal();
  keep.focus();
}
```

`showModal()` does a lot for free. It darkens the page behind, keeps clicks and the Tab key inside, and closes on Escape. The browser would focus the first button, and here that is the dangerous one. So we choose `Keep it` ourselves: an Enter pressed too fast then breaks nothing.

**2. Two answers, each with one listener.**

```js
keep.addEventListener("click", () => dialog.close());

yes.addEventListener("click", () => {
  dialog.close();
  asked.remove();
  countLeft();
  title.focus();
});
```

These lines stand **outside** `ask`, so they are added once. They read `asked` when the click comes, and by then it holds the right row.

**3. Where does the focus go?** After `Keep it` or Escape, a modal dialog gives the focus back to the button that opened it. You write nothing. After `Yes`, that button has left the page. Without help the focus falls to the `<body>`, and a keyboard user has to start again from the top. `title.focus()` works because the heading has `tabindex="-1"`: a script may focus it, but the Tab key does not stop there.

**4. Say what is left.** Count the rows after the removal, and mind the word for one.

## Common mistakes

- **Adding the `Yes` listener inside `ask`.** Open for Goa, choose `Keep it`, open for the dentist, choose `Yes`: now two listeners run, and the Goa trip is gone too. This bug hides until the second use.
- **`show()` in place of `showModal()`.** It looks almost the same, but the page behind still takes clicks and Escape does nothing.
- **Forgetting the focus after the removal.** With a mouse you never see it. Try the page once with only the keyboard.

## The whole solution

[[code-tabs]]
