## The idea

A locked tab should stay in the row: Farida can see that the result exists and will come. But it must not open, and a key that stops on it would be a dead end. So each click and each key has to ask **which tabs are open to us right now**. The office can change the answer at any moment, so an answer from the start of the page is worth nothing.

## Step by step

**1. Ask the tab itself.**

```js
const isOut = (tab) => tab.getAttribute("aria-disabled") !== "true";
```

Compare with `"true"`. The office writes `"false"`, so the attribute is still there after publishing.

**2. A click has two answers.** An ordinary tab opens. A locked one leaves everything as it was and says why in `#hint`. The real `disabled` attribute would not do here: such a button hears no click, so it could explain nothing.

**3. Walk until a tab is out.**

```js
function find(at, step) {
  let place = (at + tabs.length) % tabs.length;
  while (!isOut(tabs[place])) place = (place + step + tabs.length) % tabs.length;
  return tabs[place];
}
```

`step` is 1 or -1. It is a `while` and not an `if`, because two locked tabs may stand side by side, as `Sem 3` and `Sem 4` do. The `%` takes the walk round the ends, and there `Overall` is locked too.

**4. All four keys use the same walk.** Only the start and the direction differ:

```js
if (key === "ArrowRight") return find(at + 1, 1);
if (key === "ArrowLeft") return find(at - 1, -1);
if (key === "Home") return find(0, 1);
if (key === "End") return find(tabs.length - 1, -1);
```

`at` is the place among **all** the tabs. So the count is right even when the focus stands on a locked one after a click.

## Common mistakes

- **A list of the open tabs made once.** `tabs.filter(isOut)` at the top of the file works until the office publishes something. Then a click opens the new tab, but no key ever reaches it.
- **Stepping over just one.** Every row with a single locked tab looks right, and the next row breaks.
- **`Home` as `tabs[0]`.** Here the first tab is locked, so Home opens a result that is not out.
- **Filtering, then looking up the focused tab.** A locked tab is not in the filtered list, so `indexOf` gives -1 and the arrows start from a wrong place.

## The whole solution

[[code-tabs]]
