## Idea

Mouse wala poora page dekhta hai aur seedhe match par jaata hai. Keyboard ya screen reader wala page ko shuru se paar karta hai. HTML ki teen chhoti cheezein use bhi wahi shortcut deti hain: menu ke paar le jaane wala link, har menu ka naam, aur us page par nishaan jahan wo abhi hai.

## Kadam-kadam

**1. Menu ke paar ka link.** Wo `<body>` me sabse pehle hota hai, isliye Tab ka pehla stop wahi hai. Wo usi page ki ek `id` par le jaata hai:

```html
<a class="skip" href="#fixtures">Skip to fixtures</a>
…
<main id="fixtures">
```

Browser sirf scroll nahi karta. Wo is jagah ko agle Tab ki shuruaat ke roop me yaad bhi rakhta hai. Isliye Tab phir `<main>` ki shuruaat ke baad wale pehle link par jaata hai.

**2. Har menu ka naam.** `aria-label` aisa naam deta hai jo sirf screen reader sunata hai. Teams ke liye shabd page par pehle se hai, isliye `<nav>` usi ki taraf ishara kar sakta hai:

```html
<nav class="menu" aria-label="Main menu">
<nav class="teams" aria-labelledby="teams-title">
  <p id="teams-title">Teams</p>
```

Yahan `aria-label="Teams"` bhi utna hi sahi hai.

**3. Abhi ka page.** `aria-current="page"` link par hi lagta hai. Screen reader "current page" kehta hai, aur CSS usi attribute se link ko rang deta hai. Aankh aur kaan ko kabhi alag jawab nahi milta.

## Aam galtiyan

- **Aisa target jo hai hi nahi.** `href="#fixtures"` ho aur `<main>` par sirf `class="fixtures"`, to koi error nahi dikhta, par kuch hilta bhi nahi. Wo `id` honi chahiye.
- **Menu ke baad wala link.** Tab wo sirf doosra menu bachata hai.
- **Abhi ke page ke liye class.** `class="current"` ko rang de sakte ho, par use koi sunta nahi.
- **"Main navigation" naam.** `<nav>` khud batata hai ki wo kya hai, isliye sunne wala "Main navigation, navigation" sunta hai.

## Poora solution

[[code-tabs]]
