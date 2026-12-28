## The idea

There are now many ways to change the tab: a click, a key, a link, `Back`, and an address from a friend. If each of them opens the tab in its own way, one will be forgotten. So let the **address be the truth**. Everything changes the address, and one function makes the page agree with it.

## Step by step

**1. From an address to a tab.**

```js
const hashOf = (tab) => tab.id.replace("tab-", "#");
const tabFor = (hash) => tabs.find((tab) => hashOf(tab) === hash) ?? tabs[0];
```

An address can be old, or typed by hand. `?? tabs[0]` answers for all the hashes that name no tab, the empty one too.

**2. One function draws.** `show()` reads `location.hash` and sets each tab and each panel to on or off.

```js
window.addEventListener("hashchange", show);
show();
```

`hashchange` comes after a click on a link and after `Back`. It does not come when the page opens, so the last line is needed for a link that was sent.

**3. A click only writes the address.** `location.hash = hashOf(tab)` adds a step to the history, and `hashchange` does the rest.

**4. A key writes it without a step.**

```js
history.replaceState(null, "", hashOf(tabs[to]));
show();
tabs[to].focus();
```

Somebody who goes to the last tab with the arrows passes the ones between. With a step for each, `Back` would walk through all of them. `replaceState` puts the new address in the place of the present one. It sends no `hashchange`, so we call `show()` ourselves.

**5. The focus of a link.** The clicked link disappears with its panel, and a keyboard user would be nowhere. The click listener on the panel moves the focus to the tab before that happens. We do it only for a link, and not in `show()`: otherwise `Back` would lose the focus after each press.

The panels have the id `panel-fees`, not `fees`. So the browser finds nothing to scroll to, and the page stays still.

## Common mistakes

- **Only listening for `hashchange`.** All works while you click, and the link you send opens the first tab.
- **Trusting the hash.** `document.querySelector` finds nothing for `#2025`, and the next line stops the script.
- **`location.hash` for the keys too.** Nobody sees it before pressing `Back`.
- **A second copy of the truth.** A variable for the open tab goes wrong at the first `Back`.

## The whole solution

[[code-tabs]]
