## The idea

`px` says "this long, whatever happens". `rem` says "**this many times the letters of the page**". A reader who asks for bigger text changes the letters of the page. So everything that belongs to reading should be in `rem`, and it all follows from one number.

## Step by step

**1. Turn px into rem.** The page starts at 16px, so divide by 16:

| px | ÷ 16 | rem |
|---|---|---|
| 24 | 1.5 | `1.5rem` |
| 28 | 1.75 | `1.75rem` |
| 18 | 1.125 | `1.125rem` |
| 12 | 0.75 | `0.75rem` |
| 36 | 2.25 | `2.25rem` |
| 14 | 0.875 | `0.875rem` |

At the start nothing looks different, and that is right.

**2. Let the space grow too.** Big letters need more room round them. When padding is in `rem`, the slip keeps its shape; it looks like the same slip, seen from nearer:

```css
.line {
  padding: 0.75rem 0;
  font-size: 1.125rem;
}
```

**3. Leave the border in px.** A border is a drawn line. Nobody reads it, so it has no reason to become thicker. `px` is not a bad unit; it is the right one for things that should stay.

## Why it matters outside this page

Many people set bigger letters in their browser or phone and never touch a button. That setting changes the font size of `<html>` in the same way, as long as the page has not fixed it in `px`. Sizes in `rem` respect it, and font sizes in `px` ignore it.

## Common mistakes

- **Only the letters in `rem`.** The words get bigger, the space does not, and the lines look pressed together.
- **The smallest text forgotten.** The note is the part that needs the help most.
- **`html { font-size: 62.5%; }`.** With it `1rem` is 10px and the sums are easy. But here the button sets the page to 20px, and a slip built on 10px suddenly doubles. Divide by 16 instead.
- **The border in `rem`.** `0.125rem` looks right at 16px, and even at 20px, because the browser rounds a border down to whole pixels. At 24px it is 3px.

## The whole solution

[[code-tabs]]
