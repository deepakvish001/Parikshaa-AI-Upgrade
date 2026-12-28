## The idea

When a list changes, you can wipe out the old text or you can **show the change**. Kamala wants buyers to see the change. So the page itself has to say which piece went out and which came in.

## Step by step

**1. A pair for each change.** The old piece comes first, the new one after it:

```html
<p>Sale ends on <del>Sunday</del> <ins>Tuesday</ins>.</p>
```

It works for a word as well as for a price. The dupatta has one price and no change, so it needs no tag.

**2. One thing to find.** `<mark>` is a highlighter pen. It does not say "important", as `<strong>` does. It says: you came for this, here it is. A page of search results marks the word you typed in the same way.

**3. The side note.** `<small>` is for the terms, a copyright line, a note about the source. It is not a tag for making any text little; for that there is CSS.

## Why the tag, and not only the line

Open a page without its style sheet. A line drawn by CSS is gone, but the browser still draws one through `<del>`, because it knows what the tag means. Screen readers can use it as well, though many stay silent about it by default. When a mistake would cost money, add a word too: "Old price", "New price".

## Common mistakes

- **`<mark>` on every new price.** When five things are highlighted, the eye finds none.
- **`<del>` around the line, not the piece.** Only the part that is no longer true goes inside.
- **Leaving out what is not a price.** The day changed too.

You may also meet `<s>`. It is for something no longer valid when the page is not showing an edit of its text.

## The whole solution

[[code-tabs]]
