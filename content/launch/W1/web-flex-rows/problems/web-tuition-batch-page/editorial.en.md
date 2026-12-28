## The idea

The page and the card have the same problem. Both are a stack of parts in a box that may be taller than the parts, and the last part should be at the bottom. So both get the same answer: make the box a **column**, and let the free space collect **above** the last part.

## Step by step

**1. Give the page a least height.** A box is normally only as tall as its content, so there is no free space to share out. `min-height` creates it:

```css
.page {
  display: flex;
  flex-direction: column;
  min-height: 100vh;
}
```

It says "at least the screen". On a long page the box grows with its content, and the footer moves down with it.

**2. Push the footer down.** In a flex column an `auto` margin takes all the free space:

```css
.foot { margin-top: auto; }
```

With no free space the margin is `0`, so the footer simply follows the cards.

**3. Do the same in the card.** The grid already makes the cards of one row equally tall, so the short cards have free space:

```css
.batch { display: flex; flex-direction: column; }
.join { align-self: flex-start; margin-top: auto; }
```

`align-self` is needed because a column stretches its children to the full width. `flex-start` gives the button its own width back.

## Common mistakes

- **`position: absolute; bottom: 0` on the footer.** Right on the tall screen, but the footer no longer takes any space, so on a phone it lies over the last card.
- **`calc(100vh - 156px)`.** The number is right until a line wraps. Let the browser do the sum.
- **A fixed height for the notes.** It fits today's texts only, and leaves an empty hole on a phone.

## The whole solution

[[code-tabs]]
