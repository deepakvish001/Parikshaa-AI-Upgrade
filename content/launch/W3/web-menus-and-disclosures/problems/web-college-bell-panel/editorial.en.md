## The idea

A small panel closes in three ways, and each way has its own right place for the focus. Only `Escape` means "take me back". A click or the Tab key means "I am going there", and then the page must not pull the user back. So the function that closes the panel **does not touch the focus**. Only the Escape code adds that.

## Step by step

**1. One function for the state.**

```js
function show(open) {
  panel.hidden = !open;
  bell.setAttribute("aria-expanded", String(open));
}
```

**2. Escape.** Listen on the document, because the focus can be anywhere. Leave early when the panel is closed, or Escape would steal the focus from the search field.

```js
if (event.key !== "Escape" || panel.hidden) return;
show(false);
bell.focus();
```

**3. A click outside, and the removed row.** The usual test is `event.target.closest("#notice-box")`. Follow a click on `Mark as read`: first the list's listener removes the row. Then the click arrives at the document. Its target is the button, but that button has no parents in the page any more. `closest` finds nothing, and the panel closes. The path of the event is safe from this, because the browser writes it down before the first listener runs:

```js
if (!event.composedPath().includes(box)) show(false);
```

**4. Leaving with Tab.** `focusout` bubbles, so one listener on the box hears every loss of focus inside. `relatedTarget` is the element that gets the focus:

```js
const next = event.relatedTarget;
if (next !== null && !box.contains(next)) show(false);
```

It is `null` when a click lands on plain text, inside the panel too. That case belongs to the click listener.

**5. After a row goes.** Its button had the focus, so the focus needs a new home. The heading has `tabindex="-1"`, and from there Tab goes to the next notice.

## Common mistakes

- **`bell.focus()` in every closing.** The user clicks in the search field, types, and nothing appears.
- **`closest` on a removed element.** The panel shuts after each `Mark as read`, and with nothing else.
- **`box.contains(null)` is `false`.** Without the test for `null`, a click on the heading of the panel closes it.
- **Only clicks and Escape.** With Tab, the focus walks away under a panel that still covers the page.

## The whole solution

[[code-tabs]]
