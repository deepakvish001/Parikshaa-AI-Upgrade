## The idea

The page has two forms, and it can go from one to the other at any time. Two things must be kept apart. **What the user chose** (the number of the open day) stays through every change. **How the page looks and what it says about itself** (roles, `aria-selected`, `hidden`) is set anew for each form. If `chosen` is never touched by a change of form, nothing has to be saved or brought back.

## Step by step

**1. A function that takes everything back.** `showTabs` is given. Its opposite removes each thing that `showTabs` sets:

```js
tab.removeAttribute("role");
tab.removeAttribute("aria-selected");
tab.removeAttribute("tabindex");
panels[at].removeAttribute("role");
panels[at].hidden = false;
```

A quick way to check it: read the two functions side by side, line by line. Anything left over is a half state. A screen reader would then say "tab panel" for a part of a plain list, and the user would look for tabs that are not there.

**2. Ask the same question as the CSS.**

```js
const wide = matchMedia("(min-width: 600px)");

function fitScreen() {
  if (wide.matches) showTabs();
  else showList();
}
```

The words in the brackets are the ones in `style.css`. So the row of days and the roles change at the same pixel, at 600 and not at 599 or 601.

**3. Ask again when the answer changes.**

```js
listen();
wide.addEventListener("change", fitScreen);
fitScreen();
```

`change` comes only when the answer turns from true to false or back, not at each pixel. A `resize` listener on `window` works too; it just runs more often. The call at the end is for the first look, when nothing has changed yet.

**4. Listen once.** `listen()` stays outside `fitScreen`. The buttons are the same elements in both forms. On a phone they cannot be seen, so their listeners simply wait.

## Common mistakes

- **Looking at the width only when the page opens.** It is right on every phone and every laptop, until somebody turns the phone.
- **Showing the panels, but keeping the roles.** To the eye it is finished.
- **Starting afresh in the wide form.** With `open(0)` the reader of Day 3 is sent back to Day 1.
- **Adding the listeners at each change.** After one turn of the phone each arrow key is heard twice, and it goes two days on.

## The whole solution

[[code-tabs]]
