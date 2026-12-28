## The idea

A vertical margin says "keep others at least this far away". If two neighbours ask for 20px each, 20px makes both happy. So the browser keeps the larger margin and does not add them. This is called **margin collapsing**.

## Step by step

**1. Between notices.** 20 and 20 make 20, not 40. Write the gap you want: `margin: 40px 0`. Now 40 and 40 make 40.

**2. The edges of the paper.** The heading had `margin-top: 24px`, but nothing stood between it and the top of the notice. So the margin came out of the paper, and the clerk saw 24px of wall between notices instead of 24px of paper. Padding belongs to the box, so it cannot leave:

```css
.notice {
  margin: 40px 0;
  padding: 24px 28px;
}
```

**3. Take the margins away from the edges.** Padding stops the margins from meeting, so now they do add up. A heading that keeps its 24px would stand 48px down. Give the heading no margin at the top, and the last part none at the bottom.

**4. Put space only between two things.** A `+` rule never touches the first or the last one:

```css
.notice p + p,
.notice p + ul,
.notice ul + p {
  margin-top: 16px;
}
```

## The other way

`display: flow-root` keeps the children's margins inside the box without any padding. It is handy when a box must have no padding of its own. Here it works too, if the last part then gets 24px below it.

## Common mistakes

- **Halving the gap.** `20px` on each side only gives 20px between neighbours.
- **Padding and margin together.** Both are seen, and the space is double.
- **Only `p:last-child`.** Some notices end with a list.

Margins collapse only up and down, never left and right. Inside a flex or grid container the items' margins do not collapse either.

## The whole solution

[[code-tabs]]
