## The idea

A dialog can hand back an answer. In a `<form method="dialog">` a button closes the dialog, and the button's `value` lands in `dialog.returnValue`. Then the `close` event comes. The page needs only one listener for it. But the dialog has a memory, and that is the trap: **a dialog that ends without an answer may still hold the last one.**

## Step by step

**1. Remember whose tiffin it is, and forget the last answer.**

```js
function ask(tiffin) {
  asked = tiffin.querySelector(".spice");
  spiceFor.textContent = `For ${tiffin.querySelector(".who").textContent}`;
  dialog.returnValue = "";
  dialog.showModal();
```

Say Ravi gets `Hot`. The next dialog is for Nani, and she chooses `Not now`. That button has no `value`, so it writes nothing, and `returnValue` is still `"Hot"`. Without the reset Nani gets a very bad lunch. After Escape browsers differ: some empty the value, some leave it. An empty string before each opening settles all of it.

**2. Show the present choice.** The loop is still inside `ask`:

```js
for (const level of levels) {
  const isNow = level.value === asked.textContent;
  level.setAttribute("aria-pressed", String(isNow));
  if (isNow) level.focus();
}
```

It writes `true` **or** `false` on every button, so nothing stays from the tiffin before. The focus comes after `showModal()`, because a closed dialog cannot take it. Now a quick Enter only chooses what was there already.

**3. Use the answer in one place.**

```js
dialog.addEventListener("close", () => {
  if (dialog.returnValue !== "") asked.textContent = dialog.returnValue;
});
```

Every way out passes here: a level, `Not now`, Escape. The empty string means "no answer".

The focus goes back to the right `Change` button by itself. The browser does that for a modal dialog.

## Common mistakes

- **Trusting `returnValue` after a cancel.** It works in the first test, since nothing was chosen before. The bug needs two dialogs to show.
- **Adding the `close` listener inside `ask`.** After three openings three listeners run, and one answer changes three tiffins.
- **Only adding `aria-pressed="true"`.** The second tiffin then shows two pressed levels.
- **Leaving the focus to the browser.** It picks the first button, so an Enter too soon turns everything `Mild`.

## The whole solution

[[code-tabs]]
