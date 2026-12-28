## The idea

A page is read on screens you will never see. So do not ask "how wide is it?" but "**how wide may it become?**". That is the difference between `width` and `max-width`. What is left over at the sides goes to the `auto` margins.

## Step by step

**1. The story gets a limit.** A block fills its parent on its own. `max-width` only stops it at 680 pixels:

```css
.story {
  max-width: 680px;
  margin-left: auto;
  margin-right: auto;
}
```

On a phone the limit is never reached, so the story is as wide as the screen allows. On a laptop there is free space, and the two margins take half each.

**2. The picture follows its column.** A picture brings its own size, here 1200 by 600. `max-width: 100%` stops it at the column's width, and `height: auto` works out the height from its shape. The small picture is far from the limit, so it stays as it is.

**3. The sign box has one size.** Its text is short and 220 pixels fit on every phone, so a plain `width` is right. Only its **left** margin is `auto`. That margin takes all the free space and pushes the box to the right.

## Common mistakes

- **`width: 680px` on the story.** It looks the same on a laptop. On a phone it is wider than the screen.
- **A guessed margin.** `margin-left: 284px` is the middle on one screen only.
- **`width: 100%` on pictures.** The big one is fine, but the small one is blown up and looks blurred if it is a photo.
- **`auto` margins without a width or a limit.** A block that fills its parent has no free space to share, so nothing moves.
- **An `auto` margin on an inline picture.** It counts as zero there. Here `.photo` is already a block, in `base.css`.

## The whole solution

[[code-tabs]]
