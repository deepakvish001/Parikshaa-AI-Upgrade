## The idea

A part that opens has one fact: open or closed. Three things on the page show it: the list, the text of the button, and `aria-expanded`. If three different lines of code change them at three different moments, one day they disagree. So write **one function that sets all three** from one value.

## Step by step

**1. Pair each button with its list.** The HTML already says which list belongs to which button:

```js
for (const button of buttons) {
  const list = document.getElementById(button.getAttribute("aria-controls"));
```

`button` and `list` are made new in every turn of the loop. The first route has its own pair and the second has another, so the routes cannot mix.

**2. One function shows a state.**

```js
function show(open) {
  list.hidden = !open;
  button.setAttribute("aria-expanded", String(open));
  button.textContent = open ? "Hide stops" : `Show ${list.children.length} stops between`;
}
```

`list.children.length` counts the stops that are really in the list. Add a stop to the HTML tomorrow, and the button is still right.

**3. Use it twice.** Once at the start, so that the button gets its number, and once for each click:

```js
button.addEventListener("click", () => show(list.hidden));
show(false);
```

Look at `show(list.hidden)`. If the list is hidden now, it should open, so `hidden` is exactly the value we need. The page itself remembers the state, and no other variable has to.

**4. The keyboard comes free.** It is a real `<button>`, so `Enter` and `Space` make a click. A `<div>` would need all of that from you.

## Common mistakes

- **One `open` variable for the whole page.** Open route 12, then click on route 7A: the variable turns to `false`, and the click seems to do nothing. One route alone always works, so test two.
- **`document.querySelector(".between")` in the click.** It always finds the first list. The button of route 7A then opens the stops of route 12.
- **Changing the list and the text, but not `aria-expanded`.** On the screen all looks fine. A screen reader still says "collapsed".
- **Typing the count.** It is right today and wrong after the next change of the route.

## The whole solution

[[code-tabs]]
