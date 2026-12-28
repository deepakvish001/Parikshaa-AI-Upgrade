## Idea

Starter ek hi text aur ek hi size ke liye bana tha. Asli text lamba hota hai, aur kai log use bada kar lete hain. Isliye jo baat sirf text jaanta hai, use box pakka na kare. Teen chhoti aadatein poora kaam kar deti hain: **kam se kam oonchai, padhne wale ke saath badalne wale size, aur lambe shabd jo toot sakein**.

## Kadam-kadam

**1. Lambe shabdon ko tootne do.** Browser line ko space par todta hai, aur link me `-` ya `?` jaise kuch nishaanon par bhi. Station ke naam me inme se kuch nahi hai:

```css
.notice { overflow-wrap: anywhere; }
```

Ye aakhri raasta hai. Shabd pehle nayi line par jaata hai, aur wahan bhi na aaye tabhi tootta hai. Isliye aam shabd poore rehte hain. Ye value inherit hoti hai, isliye links aur buttons ko bhi milti hai. `nowrap` wale rules hatane honge, warna koi line toot hi nahi sakti.

**2. Kam se kam oonchai, pakki nahi.**

```css
.badge { min-height: 28px; font-size: .875em; }
.btn { min-height: 44px; font-size: 1em; }
```

`height: 44px` me box 44 px ka hi rehta hai aur doosri line bahar gir jaati hai. `min-height` me wo chhote text par 44 px ka hai aur lambe text par badhta hai.

**3. Size `em` me.** `.875em` yaani aas-paas ke text ka 0.875 guna: Asha ke liye 14 px, Meera ke liye 28 px. `14px` dono ke liye 14 px hi hai.

## `anywhere` ya `break-word`

Dono lambe shabd ko ek jaisa todte hain. Fark flex ya grid ki row me dikhta hai. Wahan child apne sabse lambe tukde se chhota nahi hota. `break-word` poore email ko ab bhi ek tukda ginta hai, isliye box zyada chauda rehta hai. `anywhere` use tootne wala ginta hai, isliye box sikud sakta hai. `break-word` ke saath ek line aur likhni padti hai:

```css
.contact-text { min-width: 0; }
```

## Asli padhne wale

Meera ka box ek asli setting ki jagah hai: browser me bada text size. Usse `1rem` ka matlab badal jaata hai, isliye `em` aur `rem` uske saath chalte hain aur `px` nahi. Accessibility ke rules (WCAG) kehte hain ki text 200% tak bada ho sake aur kuch khoye nahi.

Lambe aam shabdon ke liye `hyphens: auto` bhi hai. Wo syllables ke beech todta hai aur hyphen lagata hai, par use page par sahi `lang` chahiye aur aisa browser jiske paas us bhasha ki word list ho.

## Aam galtiyan

- **`word-break: break-all`.** Ye kisi bhi line ke ant par tod deta hai, isliye "kitchen" ka "kitc" aur "hen" ho sakta hai.
- **Sirf `overflow-wrap: break-word`.** Station ka naam theek ho jaata hai, par flex row ka email ab bhi bahar nikalta hai.
- **Text `px` me.** Box badhte hain, par badge aur button usi ke liye chhote rehte hain jise bade chahiye.
- **Badi pakki oonchai.** Jis laptop par naapi us par sahi, aur phone par ek line kam.

## Poora solution

[[code-tabs]]
