## The idea

Some elements do something by themselves when they are clicked. A link goes to its address: another page, or a place on this one, as `#route-12` here. Your listener runs **first**, and the browser waits until all listeners are done. Then it asks: did anyone call `event.preventDefault()`? If so, it leaves its own part out.

So the page works in two ways. Without a script the links open the cards. With it, the same links fill the panel.

## Step by step

**1. Pick only the links you want to change.**

```js
const links = document.querySelectorAll("a[data-route]");
```

The fourth link has no `data-route`, gets no listener, and stays an ordinary link.

**2. Stop the journey, then show.**

```js
link.addEventListener("click", (event) => {
  event.preventDefault();
  show(event.currentTarget);
});
```

The click may land on the number inside the link, so take `currentTarget`.

**3. Draw the panel from the data.** `link.dataset.route` is the key in `ROUTES`. `replaceChildren` takes the old stops away and puts the new ones in, in one go.

**4. Move the mark.** Take `aria-current` off all the links, then set it on the open one.

`Enter` on a link makes a `click` too, so the keyboard needs no code.

## Common mistakes

- **No `preventDefault`.** The panel fills, but the browser also opens the card `#route-12` and jumps down to it. On a phone the panel is out of sight. If the link led to another page, that page would open and your panel would be gone.
- **`return false`.** This works in an old `onclick` attribute. In a listener made with `addEventListener` nobody looks at what it returns, and the page jumps all the same.
- **Stopping every link.** Then `All timings in one table` does nothing at all, a dead link.
- **Leaving the old mark.** After three clicks, three routes claim to be open.

On a real site, let clicks with Ctrl or Cmd held go through (`event.ctrlKey`, `event.metaKey`), because people open new tabs that way.

## The whole solution

[[code-tabs]]
