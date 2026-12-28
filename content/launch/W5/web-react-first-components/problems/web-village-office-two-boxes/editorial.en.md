## The idea

React does not own the whole page. It owns the elements you hand to `createRoot`, and a page may have several. What `render` gets is an element of React: a plain description of what to show, made by `createElement`. A tag in JSX is a short way to write that very call.

## Step by step

**1. One root for each box.** Find the box, make a root of it, draw:

```js
const hours = createRoot(document.getElementById("hours-box"));
hours.render(createElement(OfficeHours));
```

`OfficeHours` stands there without quotes and without `()`. You hand over the function, and React runs it.

**2. The notice.** From the outside in: a `p` with a class, and inside it a text and a `strong`. The inner element is one more call:

```js
createElement("p", { className: "notice" }, "Ration card camp on Friday ", createElement("strong", null, "11 am"))
```

`null` keeps the second place free, as the `strong` has no attributes.

## Common mistakes

- **`createElement(OfficeHours())`.** This runs the component yourself, outside React. A component that remembers something, as this one does, breaks at once, and the script stops there. Both boxes stay empty.
- **Both on one root.** A root shows one thing. The second `render` replaces the first, so the notice stands in the left box and the hours are gone.
- **A root on an element that holds too much.** `render` replaces everything inside it. With the whole sheet as the root, the heading and the line about window 2 disappear.
- **Only one `createRoot`.** The second box stays empty, and nothing tells you.

`document.createElement` is another function: it makes an element of the page, and React cannot draw that.

## The whole solution

[[code-tabs]]
