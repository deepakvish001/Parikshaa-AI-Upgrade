## The idea

Both properties change only how the box is **painted**. Nothing moves and no size changes: the corners are cut round, and a shadow is drawn behind the card.

## Step by step

**1. The card's corners.** One length rounds all four:

```css
.card {
  border-radius: 24px;
}
```

At each corner the browser fits in a quarter of a circle with a radius of 24 pixels.

**2. The round photo.** Let every corner take half of the side. Then the four quarter circles meet, no straight edge is left, and the square is a circle:

```css
.photo {
  border-radius: 50%;
}
```

The first photo is 176 pixels wide, Nani's is 248. A percentage is worked out again for each box, so one rule suits both. The golden border follows the curve by itself.

**3. The shadow.** Read the line from left to right: side, down, blur, colour.

```css
box-shadow: 0 12px 32px rgba(5, 45, 50, 0.5);
```

Light comes from above, so the shadow goes down and not to the side. The blur makes its edge soft, and the half-strong colour lets the page show through.

## Common mistakes

- **Half the size in pixels.** `88px` makes the first photo round. Nani's photo needs 124, so with 88 it is only a square with soft corners.
- **`img` instead of `.photo`.** The postage stamp is a picture too, and it would lose its corners.
- **The first two lengths swapped.** `12px 0` pushes the shadow to the right.
- **No blur.** `0 12px` and a colour is allowed, but it draws a hard strip below the card.

## The whole solution

[[code-tabs]]
