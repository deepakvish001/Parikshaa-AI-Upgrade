## The idea

Two separate things are needed. JavaScript works out **one value** per tank and hands it to CSS, and CSS does the drawing. And the work must start at the right moment, when the tanks are on the page.

## Step by step

**1. From litres to percent.** `dataset` gives text, so make numbers first:

```js
const share = (Number(tank.dataset.litres) / Number(tank.dataset.holds)) * 100;
const percent = Math.min(Math.round(share), 100);
```

`Math.min` gives the smaller of the two. The Market tank measures 105 percent, and 100 wins.

**2. Give the value to the style sheet.** Every element has a `style`. A name that starts with `--` is set with `setProperty`:

```js
tank.style.setProperty("--level", `${percent}%`);
```

`style.css` says `height: var(--level)`, which means "as high as the variable says". Each tank has its own `--level`, so each has its own water.

**3. Wait for the page.** The browser reads the file from top to bottom. When it meets the script in the `<head>`, it stops and runs it, and `document.querySelectorAll(".tank")` finds nothing. When the last line has been read, the browser sends the event `DOMContentLoaded`. Tell it which function to run then:

```js
document.addEventListener("DOMContentLoaded", fillTanks);
```

There are no brackets after `fillTanks`: you hand over the function, the browser calls it later. In your own pages, `<script defer src="…">` waits in the same way.

## Common mistakes

- **Calling `fillTanks()` at once.** The list is empty, the loop runs zero times and there is no error. That silence makes the bug hard to see.
- **`percent` without the `%`.** A height of `62` means nothing in CSS. The text is right and the tank stays empty.
- **No upper end.** The Market tank says `105%`, and its water runs over the edge.
- **`percent <= 25`.** "Below 25" leaves 25 itself out. Temple road, with exactly 25 percent, must stay blue.

## The whole solution

[[code-tabs]]
