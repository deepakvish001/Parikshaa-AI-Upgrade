## The idea

Text on a page takes its font from its parent. Form controls do not: the browser gives each kind its own font, width and way of measuring. So the work is **to take these differences away once, for all controls together**.

## Step by step

**1. Choose by element, not by type.** `input` covers text, date, number, phone, time and every type you add later:

```css
input,
select,
button {
  font: inherit;
}
```

`font: inherit` takes size, family, weight and line height from the parent. One more gain: Safari on an iPhone zooms the page when a field has letters smaller than 16 px. At 17 px it does not.

**2. Give a height, and say what it includes.** Browsers measure a `select` and a `button` with their border inside, but a text field without it. The same `height: 48px` then gives two results. One line makes them agree:

```css
box-sizing: border-box;
height: 48px;
```

**3. Fill the box.** `width: 100%` means the width of `.field`. With `border-box` the padding and the border are part of it, so nothing sticks out.

**4. Colour the example text.**

```css
::placeholder {
  color: #61756a;
  opacity: 1;
}
```

`::placeholder` is only the example text. Firefox makes it half clear by itself, and `opacity: 1` stops that. The grey is still easy to read on white, yet lighter than typed text, so an empty field does not look filled.

## Common mistakes

- **Only padding, no height.** A date field has an icon inside and a `select` has its own spacing, so the heights are not sure to be equal, and not 48 px.
- **No `border-box`.** Text fields become 66 px high and stick out on the right.
- **A list of types.** `input[type="text"]` and two more suit the first form. The phone and time fields of the second form are missed.
- **The grey on `input`.** Then typed text is grey as well, and nobody sees which fields are done.

## The whole solution

[[code-tabs]]
