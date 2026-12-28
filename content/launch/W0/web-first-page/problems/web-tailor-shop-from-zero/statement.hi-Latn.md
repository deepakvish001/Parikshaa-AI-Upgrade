Ab tak har file me frame bana hua milta tha. Is baar `index.html` me sirf ek comment aur Rafiq ki teen lines hain. Isliye abhi page saada hai: koi rang nahi, sab ek hi line me. Styles `style.css` me tayyar hain.

**`index.html` me poora page likho.** Frame in lines se banta hai, upar se neeche:

- `<!doctype html>` pehli line hai. Wo kehti hai: ye modern HTML hai.
- `<html lang="en">` ke andar dono hisse hain, pehle `<head>`, phir `<body>`.

**`<head>` me:**

- `<meta charset="utf-8">` se har akshar sahi dikhta hai, `₹` aur Hindi bhi.
- `<meta name="viewport" content="width=device-width, initial-scale=1">` page ko phone jitna chauda rakhta hai, bahut chhota nahi.
- ek `<title>` jisme `Rafiq Tailors, Jhansi` ho.
- `<link rel="stylesheet" href="style.css">` styles ko laata hai.

**`<body>` me:**

- ek `<h1>` jisme `Rafiq Tailors` ho.
- ek `<p>` jisme `Shirts and kurtas are ready in 3 days.` ho.
- ek `<p>` jisme `Open from 10 to 8, closed on Friday.` ho.

`<meta>` aur `<link>` me koi text nahi hota, isliye unka closing tag nahi hota. `<title>`, `<head>`, `<body>` aur `<html>` ko band karo. Dono hisse ek ke baad ek aate hain, aise:

```html
<html>
  <head> … </head>
  <body> … </body>
</html>
```

Koi khula text na bache: page har line ek hi baar dikhata hai. `<link>` sahi hote hi upar ek peela naapne wala tape aa jaata hai.
