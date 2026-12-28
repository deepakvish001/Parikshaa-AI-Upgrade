## Idea

Aise page ko samjhane se aasan use draw karna hai. CSS theek yahi karne deta hai: **har hisse ko ek naam do, phir unhi naamon se map likho**. Screen badi hone par hisson ke naam wahi rehte hain, sirf map badalta hai.

## Kadam-kadam

**1. Hisson ko naam do.** Har hissa apna naam ek baar batata hai:

```css
.top { grid-area: top; }
.water { grid-area: water; }
.notices { grid-area: notices; }
.contacts { grid-area: contacts; }
.foot { grid-area: foot; }
```

**2. Phone ka map.** Ek text ek row hai, aur yahan har row me ek naam hai:

```css
.page {
  display: grid;
  grid-template-areas:
    "top"
    "water"
    "notices"
    "contacts"
    "foot";
  gap: 16px;
}
```

**3. 800 px se naya map.** Teen rows, har ek me teen naam:

```css
@media (min-width: 800px) {
  .page {
    grid-template-columns: repeat(3, minmax(0, 1fr));
    grid-template-areas:
      "top top water"
      "notices notices water"
      "contacts foot foot";
  }
}
```

`water` do rows me likha hai, isliye wo hissa do rows ooncha hai, gap ke saath. Ek naam ko hamesha poora rectangle banana hota hai. Agar L jaisa shape bane, to browser poora map hi chhod deta hai.

**Line numbers bhi chalte hain.** `grid-column: 3` aur `grid-row: 1 / span 2` water wale box ko usi jagah rakhte hain. Map bas padhne me aasan hai, aur agle saal badalne me bhi.

## Aankhon ka order, keyboard ka order

Map screen par boxes ko hilata hai, aur kuch nahi. Tab key aur screen reader **HTML ke order** par chalte hain: header, water, notices, contacts, footer. Khud dekho: 1280 px par Tab dabao. Focus pehle notices ke links par jaata hai, phir phone numbers par. Isliye HTML aise order me likho jo akela bhi samajh aaye, aur map ko uske paas rakho. Agar kisi map se focus page par idhar-udhar koodne lage, to HTML badlo.

## Aam galtiyan

- **Naam hain, par phone ka map nahi.** Jo naam kisi map me nahi hai, use browser chhodta nahi. Wo grid ke bahar ek nayi jagah banata hai, aur paanchon hisse wahin aa jaate hain, ek ke upar ek. Phone ka map likho, ya naam media query ke andar rakho.
- **Columns ki width nahi likhi.** Map sirf batata hai ki kaun kahan hai. `grid-template-columns` ke bina har column apne content se naapa jaata hai, aur teeno barabar nahi hote.
- **`align-items: start`.** Tab har hissa sirf apne content jitna ooncha hai, aur water wala box notices se pehle khatam ho jaata hai. Iske bina hisse khinch kar apni jagah bhar dete hain.
- **`min-width: 801px`.** Bilkul 800 px par page abhi bhi ek column me hai.

## Poora solution

[[code-tabs]]
