## The idea

Tabs are more than buttons that hide things. A person who hears the page must learn three facts: these three belong together, this one is open, and that box below is its content. And one who uses only keys expects the same keys that work in every other set of tabs. Roles and attributes tell the facts, and a small script keeps them true.

## Step by step

**1. Write the starting state in the HTML.** For a closed tab and its panel:

```html
<button class="tab" id="tab-godavari" type="button" role="tab"
        aria-controls="panel-godavari" aria-selected="false" tabindex="-1">Godavari</button>
<div class="panel" id="panel-godavari" role="tabpanel" aria-labelledby="tab-godavari" hidden>…</div>
```

The page is now right even before the script runs, and nothing flashes. `aria-controls` points from the tab to the panel, `aria-labelledby` points back.

**2. One function opens a tab.** It goes over all tabs and sets each to on or off:

```js
function open(chosen) {
  for (const tab of tabs) {
    const on = tab === chosen;
    tab.setAttribute("aria-selected", String(on));
    tab.tabIndex = on ? 0 : -1;
    document.getElementById(tab.getAttribute("aria-controls")).hidden = !on;
  }
}
```

It never asks which one was open before. So there is no way to end up with two open blocks.

**3. Handle the keys.** Turn a key into a place, then open that tab and focus it:

```js
if (key === "ArrowRight") return (at + 1) % tabs.length;
if (key === "ArrowLeft") return (at - 1 + tabs.length) % tabs.length;
```

`%` makes the line a circle: one after the last is 0. The `+ tabs.length` keeps the number from going below 0, because in JavaScript `-1 % 3` is `-1`. Call `preventDefault()`, or `Home` and `End` also scroll the page.

**4. One stop for the Tab key.** Only the open tab has `tabIndex` 0. From there the next stop is the link in the panel. This is called a roving tabindex: the 0 travels with the choice.

## Common mistakes

- **Only `click`.** Enter and Space work, as these are buttons, but the arrows do nothing.
- **Moving the choice but not the focus.** Then the next arrow key still starts from the old tab.
- **Three stops for Tab.** With ten tabs, a keyboard user would need ten presses to reach the text.
- **A class for the open tab.** It paints, but it says nothing. `aria-selected` does both.

## The whole solution

[[code-tabs]]
