## The idea

An opening tag says "from here". A closing tag says "up to here". If the second one is missing, the browser has to guess where the end is, and it often guesses "never". That is why one missing `</h1>` made the whole poster red.

## Step by step

**1. The heading.** Everything after `<h1>` was inside the heading. With `</h1>` right after the name, the red band ends there.

**2. The collar.** The yellow mark went on through the next lines too. The browser remembers an open `<strong>` and opens it again in each new paragraph. One `</strong>` after `collar` stops it everywhere.

**3. The crossed pair.** Here both closing tags were present, but crossed:

```html
<p>Open till <strong>9 at night</p></strong>
```

The big box is shut while the small one inside it is still open. The right order is like a mirror: `<p>`, `<strong>`, text, `</strong>`, `</p>`. A tag inside another is said to be **nested** in it.

## If the browser repairs it, why care?

This time the guess was good, and the page looked right. In a longer page the same mistake can put a whole part in the wrong box. Then a colour is wrong far away from the real fault, and you search for an hour. A clean file has only one meaning.

## Common mistakes

- **`<strong>` twice, in place of `</strong>`.** The second one opens another box; nothing is closed.
- **Closing at the end of the line out of habit.** Then the whole sentence is important, and so nothing is.
- **Looking only at the page.** When something is wrong, find the last place that looks right. The fault is usually just after it.

## The whole solution

[[code-tabs]]
