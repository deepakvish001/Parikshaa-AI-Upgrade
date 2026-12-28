## The idea

A token is one drawing in many sizes. When the letters get bigger, the space, the corners and the icon must get bigger by the same amount. So there should be **one number that changes, the letters, and everything else should follow it**. The unit for that is `em`.

## Step by step

**1. The letters look outwards.** In `font-size`, `1em` is the font size of the parent. It cannot be the element's own, for that is what we are just setting:

```css
.token {
  font-size: 0.8em;
}
```

In 20px text this gives 16px, and in the 40px heading 32px.

**2. Everything else looks at the token itself.** In every other property, `1em` is the element's own font size, after step 1:

```css
.token {
  padding: 0.25em 0.75em;
  border-radius: 0.5em;
}
```

With letters of 16px the padding is 4px and 12px. With 48px it is 12px and 36px. The shape is the same.

**3. The icon joins in.** `.token-icon` sets no font size, so it receives the letters of its token. Its `1.25em` is 1.25 times those letters.

**4. The size classes say one thing only.**

```css
.token-large {
  font-size: 2.4em;
}
```

The padding is not repeated. It was written as a rule, not as a number, so it works for sizes nobody has thought of yet, such as a token in a heading.

## `em` or `rem`?

`rem` always looks at the page. It is good for the text and space of the page itself. `em` looks at the letters nearby. It is good for small parts that are used inside other things: tokens, buttons, icons.

## Common mistakes

- **Letters in `rem`.** `1rem`, `0.875rem` and `3rem` look perfect in this 20px text. In the heading the token stays small beside big words.
- **Padding in `rem`.** The number 47 grows to three times its size and its box stays thin.
- **px again in each class.** It works for the three sizes you wrote and breaks at the fourth.
- **An `em` inside an `em`.** Font sizes multiply: a token inside another token would be 0.8 × 0.8. Set the letters on one element of the part only, not on the number inside it too.

## The whole solution

[[code-tabs]]
