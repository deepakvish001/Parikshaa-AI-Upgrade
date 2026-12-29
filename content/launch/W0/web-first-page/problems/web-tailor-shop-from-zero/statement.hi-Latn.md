**`index.html` me poora page likho.** Usme sirf ek comment aur Rafiq ki teen lines hain. Styles `style.css` me tayyar hain.

Frame, upar se neeche:

- `<!doctype html>` pehli line hai: ye modern HTML hai.
- `<html lang="en">` ke andar pehle `<head>`, phir `<body>`.

**`<head>` me:**

- `<meta charset="utf-8">` se har akshar sahi dikhta hai, `₹` aur Hindi bhi.
- `<meta name="viewport" content="width=device-width, initial-scale=1">` page ko phone jitna chauda rakhta hai.
- ek `<title>` jisme `Rafiq Tailors, Jhansi` ho.
- `<link rel="stylesheet" href="style.css">` styles laata hai.

**`<body>` me:**

- ek `<h1>` jisme `Rafiq Tailors` ho.
- ek `<p>` jisme `Shirts and kurtas are ready in 3 days.` ho.
- ek `<p>` jisme `Open from 10 to 8, closed on Friday.` ho.

`<meta>` aur `<link>` ka closing tag nahi hota. `<title>`, `<head>`, `<body>` aur `<html>` ko band karo:

```html
<html>
  <head> … </head>
  <body> … </body>
</html>
```

Koi khula text na bache: har line ek hi baar dikhe. `<link>` sahi hote hi upar ek peela naapne wala tape aa jaata hai.
