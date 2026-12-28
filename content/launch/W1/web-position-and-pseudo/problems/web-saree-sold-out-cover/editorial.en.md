## The idea

You do not know the picture's size: it is different on each screen and for each saree. So do not give the cover a size at all. Hold it at the four sides of the picture, and it is stretched between them.

## Step by step

**1. Choose the frame.** An absolute element is measured from its nearest ancestor with a position. Here the frame is the picture, not the card:

```css
.picture { position: relative; }
```

**2. Hold all four sides.** `inset: 0` is short for `top: 0; right: 0; bottom: 0; left: 0`:

```css
.cover {
  position: absolute;
  inset: 0;
}
```

With both `left` and `right` given and no width, the browser works out the width itself. The same goes for the height. A bigger picture simply gives a bigger cover.

**3. Centre the words.** The cover now has its size, so centring is an ordinary job for its own layout:

```css
.cover {
  display: grid;
  place-items: center;
}
```

One line or two, the text box stands in the middle.

## Common mistakes

- **`position: relative` on the card.** The card also holds the name and the price, so the cover hides them. The frame must be the element you want to cover.
- **`width: 100%; height: 100%` and no `top`.** The size is right, but the cover stays where it stood in the flow: just under the picture.
- **A padding that pushes the words down.** `138px` looks right at 300px high. On the phone's 190px it is far too low.

## The whole solution

[[code-tabs]]
