## The idea

A page's text comes first, its pictures later. Until a picture comes, the browser knows only what the HTML says. If that is nothing, it keeps no room, and everything below moves when the picture lands. **Tell the browser the shape early, and nothing has to move.**

## Step by step

**1. Write the two numbers.** They are the size of the picture file itself:

```html
<img id="choir" src="choir.svg" alt="…" width="600" height="800">
```

**2. See how the CSS uses them.** The photo is not 600 px wide on a phone. `style.css` has:

```css
img { max-width: 100%; height: auto; }
```

The width shrinks to the space there is. For `height: auto` the browser takes the shape from your numbers: 600 to 800. In a place 300 px wide it keeps 400 px of height, and that before the file arrives.

**3. Let the low photos wait.** `loading="lazy"` tells the browser to fetch a photo when the reader comes near it. A parent who reads only the first lines does not pay for the rest.

**4. Leave the first photo alone.** It is on the first screen. With `lazy` the browser would wait for the layout before asking for it, and the biggest photo would come later than it could.

## Common mistakes

- **Width and height swapped.** The tall choir gets a wide place, and the text jumps after all.
- **One size for all.** Each photo has its own shape. What matters is how the two numbers relate.
- **`width="600px"`.** The attribute takes a plain number. The unit belongs to CSS.
- **Fixed sizes in a `style`.** They win over `height: auto`, and the photo is pressed out of shape on a phone.
- **`lazy` without a size.** Then the text jumps while the reader is scrolling, which is worse.

## The whole solution

[[code-tabs]]
