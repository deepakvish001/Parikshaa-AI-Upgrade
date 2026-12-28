Until now every file gave you its frame. This time `index.html` has only a comment and Rafiq's three lines. So the page is plain for now: no colours, all in one row. The styles wait in `style.css`.

**Write the whole page in `index.html`.** These lines make the frame, from top to bottom:

- `<!doctype html>` is the first line. It says: this is modern HTML.
- `<html lang="en">` holds the two parts, first `<head>`, then `<body>`.

**In the `<head>`:**

- `<meta charset="utf-8">` lets every letter show right, `₹` and Hindi too.
- `<meta name="viewport" content="width=device-width, initial-scale=1">` makes the page as wide as the phone, not tiny.
- a `<title>` with `Rafiq Tailors, Jhansi`.
- `<link rel="stylesheet" href="style.css">` brings in the styles.

**In the `<body>`:**

- one `<h1>` with `Rafiq Tailors`.
- a `<p>` with `Shirts and kurtas are ready in 3 days.`
- a `<p>` with `Open from 10 to 8, closed on Friday.`

`<meta>` and `<link>` hold no text, so they have no closing tag. Close `<title>`, `<head>`, `<body>` and `<html>`. The two parts stand one after the other, like this:

```html
<html>
  <head> … </head>
  <body> … </body>
</html>
```

No loose text may stay: the page shows each line once. When the `<link>` is right, a yellow measuring tape appears at the top.
