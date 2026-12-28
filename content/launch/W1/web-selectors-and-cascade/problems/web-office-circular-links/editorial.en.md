## The idea

A link says a lot about itself before anyone gives it a class. Its address shows whether it is a file, a phone number or a page. A selector in square brackets reads that. Then the office can add a circular tomorrow, and it gets the right look with no extra work.

## Step by step

**1. The end of an address.** A file's kind stands at its end, so use `$=`, and keep the dot:

```css
a[href$=".pdf"] {
  color: rgb(170, 24, 44);
}
```

**2. The beginning.** The kind of link stands at the start of the address. `^=` with `tel:` finds phone numbers. The colon matters, because the page `telephone-list.html` begins with `tel` too.

**3. Anywhere.** The word `leave` may be in a file name or in a folder, so it needs `*=`.

**4. Just being there.** For `download` the value is not our business:

```css
a[download] {
  background-color: rgb(222, 235, 250);
}
```

This finds `download` alone and `download="uniform-order-2026.pdf"` alike.

**5. Exactly this.** `li[data-state="new"]` compares the whole value, so `renewed` stays out.

The first row and its link fit three rules. They change different things, so all three show together.

## Common mistakes

- **`*=` for everything.** `[href*="pdf"]` also finds a help page about PDFs, and `[data-state*="new"]` also finds `renewed`. Choose the narrowest form that is still true.
- **`[download=""]`.** This finds only the empty attribute, and misses the ones with a file name.
- **Forgetting the colon.** `[href^="tel"]` looks right on the first list and fails on the older one.
- **Swapping `^` and `$`.** `^` is the beginning, `$` is the end.

## The whole solution

[[code-tabs]]
