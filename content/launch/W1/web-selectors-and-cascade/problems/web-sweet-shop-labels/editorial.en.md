## The idea

A tag's name says what a thing is. Often you need a finer choice: not every `span`, only those that warn about nuts. For that the HTML gives names of its own. A **class** is a name for a group, an **id** is a name for one single thing.

## Step by step

**1. A label that many share.** Put a dot before the class name:

```css
.nuts {
  color: rgb(124, 45, 18);
  background-color: rgb(254, 215, 170);
}
```

This finds every tag that has `nuts` among its classes. The anjeer barfi carries `tag nuts` on one label and `tag sugar-free` on the other, and each gets its own colours. The shape of the label still comes from `.tag` in `base.css`: two classes on one tag simply work together.

**2. The second group.** The rule for `.sugar-free` has the same shape. No tag's name stands before the dot, so it also reaches the paragraph about the gift box.

**3. The one special card.** An id takes a hash:

```css
#todays-special {
  background-color: rgb(255, 243, 205);
  border-color: rgb(217, 119, 6);
}
```

An id should be on one tag only. If tomorrow the special is another sweet, the shop moves the id in the HTML, and the CSS stays the same.

## Common mistakes

- **No sign at all.** `nuts` alone looks for a tag called `<nuts>`. There is none, and the browser does not complain.
- **The wrong sign.** `#nuts` looks for an id. The word is there only as a class, so nothing is found.
- **A space in between.** `.tag .nuts` means "a `.nuts` inside a `.tag`". For one tag with both classes, write `.tag.nuts`, or here just `.nuts`.
- **Tying it to a tag.** `span.nuts` works today and misses the `strong` on the next tray.

## The whole solution

[[code-tabs]]
