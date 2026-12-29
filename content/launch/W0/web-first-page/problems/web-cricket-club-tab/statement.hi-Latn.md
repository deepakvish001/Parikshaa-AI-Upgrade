**`index.html` me tab wale shabd `<title>` me le jao aur page ki language batao.**

HTML file me `<html>` ke andar do hisse hote hain:

- `<body>`: jo kuch log page par dekhte hain.
- `<head>`: page ke baare me baatein, browser ke liye. Tab (window ke upar ka chhota label) apne shabd yahan ke `<title>` se leta hai:

```html
<head>
  <title>Exam dates - Hill School</title>
</head>
```

Title me saade shabd hote hain, andar koi tag nahi.

Do kaam karo:

- **Line hatao.** `Sunday match - Gully Stars` ko, uske `<p>` tags ke saath, `<body>` se nikaalo. Wahi shabd `<head>` me ek `<title>` me likho.
- **Language batao.** Opening `<html>` tag ko attribute `lang="en"` do; `en` matlab English. Screen reader (page padh kar sunane wala program) aur translation ise use karte hain.

Heading aur match ki teen lines ko waise hi rehne do.

`tab.js` page par ek tab banata hai. Ant me us par `Sunday match - Gully Stars` dikhta hai, aur neeche ki patti par `Language: English`.
