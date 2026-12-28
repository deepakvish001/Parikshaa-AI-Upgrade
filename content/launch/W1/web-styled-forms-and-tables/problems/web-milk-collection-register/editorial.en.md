## The idea

Nothing here is hard alone. The difficulty is where the parts meet: two sticky directions in one corner, a stripe against a mark, a sticky cell against the keyboard. Build it in layers and look after each one.

## Step by step

**1. The box** has `max-height: 420px` and `overflow: auto`. Now it scrolls, and not the page.

**2. What stays.** Heading cells get `top: 0`, member cells `left: 0`, and the corner gets both. Sticky cells lie above normal ones; among themselves the later one in the HTML wins. So say who is above whom:

```css
thead th { z-index: 2; }
tbody th { z-index: 1; }
thead th:first-child { left: 0; z-index: 3; }
```

**3. The rows.** The colour stands on the `tr`. The member cell takes it over, whatever it is at the moment:

```css
tbody th { background: inherit; }
```

**4. The mark.** `:focus-within` matches a row while something in it has the focus. Write `tbody tr:focus-within`, after the stripes. It is then as strong as `tbody tr:nth-child(even)`, and the later rule wins.

**5. The keyboard.** The browser scrolls a focused field into view, but it does not know that 48px at the top and 128px at the left are covered. Tell it:

```css
.box { scroll-padding: 48px 0 0 128px; }
```

**6. The fields.** One width, one height, `tabular-nums`, and `:user-invalid` for the wrong litres. It waits until the field was left or the form was sent. The word "Check" in the total says the same without colour.

## Common mistakes

- **No `z-index`.** The names slide over the corner.
- **A member cell without a background.** The litres run through the names.
- **No `scroll-padding`.** With a mouse all is well. With Shift+Tab the focus disappears behind the names.
- **`tr:focus-within`.** Weaker than the stripe rule, so every second row never turns yellow.

## The whole solution

[[code-tabs]]
