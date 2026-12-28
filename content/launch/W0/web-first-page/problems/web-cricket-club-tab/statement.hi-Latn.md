Gully Stars ke page par upar ek line hai jiski wahan kisi ko zaroorat nahi. Wo browser ke **tab** ke liye thi: browser window me sabse upar ka chhota label. Abhi tab par sirf file ka naam dikhta hai.

HTML file me `<html>` ke andar do hisse hote hain:

- `<body>`: sab kuch jo log page par dekhte hain.
- `<head>`: page ke baare me baatein, browser ke liye. Tab ke shabd yahan jaate hain, `<title>` me:

```html
<head>
  <title>Exam dates - Hill School</title>
</head>
```

Title saade shabd hain, unke andar koi aur tag nahi. Bookmarks aur search results me bhi page ka yahi naam dikhta hai.

**`index.html` me do kaam karo:**

- **Line ko hatao aur sahi jagah rakho.** `Sunday match - Gully Stars` ko, uske `<p>` tags ke saath, `<body>` se nikaalo. Wahi shabd `<head>` me ek `<title>` me likho.
- **Language batao.** Opening `<html>` tag ko attribute `lang="en"` do; `en` English ka chhota code hai. Ab screen reader, yaani page padh kar sunane wala program, English awaaz chunta hai, aur browser jaanta hai ki translation kab poochhna hai.

Heading aur match ki teen lines ko waise hi rehne do.

Yahan tum apna asli tab nahi dekh sakte, isliye `tab.js` page par ek tab bana deta hai. Ant me us tab par `Sunday match - Gully Stars` dikhta hai, aur uske neeche ki patti par `Language: English`.
