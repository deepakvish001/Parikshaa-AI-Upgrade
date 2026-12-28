## The idea

The panel has two parents. In the page it stands in `#layer`, far from the order form. In React it is still a child of `PlaceField`, and so of the order form. HTML looks at the first parent, so one form is not inside the other. React's events look at the second one, and that is the surprise.

## Step by step

**1. Draw it somewhere else.** `createPortal` takes what to draw and where:

```tsx
return createPortal(<div className="panel" role="dialog">…</div>, document.getElementById("layer")!);
```

Props and state work as always. Only the place in the page is another one.

**2. Keep the submit in the panel.** A React event goes up from component to component. So the panel's `submit` also reaches the `onSubmit` of the order form, although that form is not around it in the page.

```tsx
event.preventDefault();
event.stopPropagation();
```

The first line stops the browser from loading the page again. The second one stops the event before it reaches the order form.

**3. Add, choose, close.** `PlaceField` keeps the list of places. The chosen place belongs to the order form, so it is told with `onPlace(address)`. All of this happens in one event, so React draws once: the new option and the new choice arrive together.

**4. Move the focus.** After adding it goes to the select, where the result is seen. After `Close` or `Escape` it goes back to `New address`. The panel is on the page only while it is open, so its field is empty each time, and `autoFocus` puts the focus there.

## Common mistakes

- **No `stopPropagation()`.** The address is added, and at the same moment an order goes out to the old place.
- **The new address only goes into the list.** The select still shows the old place, and the garlands go there.
- **A button with a click, but no form.** With the mouse all is well, but `Enter` in the field does nothing. A form gives you both.
- **The panel is only taken away.** The focus was inside it, and now it is nowhere.

## The whole solution

[[code-tabs]]
