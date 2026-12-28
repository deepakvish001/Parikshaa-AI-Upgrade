## Idea

Ek page, padhne ki teen jagah: phone, badi screen, aur kaagaz. Teenon me bar page ka aam hissa hai. Screen par wo chipakta bhi hai, ek baar neeche aur ek baar upar. Kaagaz par kuch chipak nahi sakta, isliye wo rules sirf screen ke liye likhe hain.

## Kadam-kadam

**1. Bar ko phone ke neeche chipkao.**

```css
@media screen and (width < 880px) {
  .bar { position: sticky; bottom: 0; margin: 0 -16px; }
}
```

Sticky bar page ke ant me apni jagah bachaye rakhta hai. Isliye scroll ke ant me aakhri item khula rehta hai, aur list ke neeche andaaze se jagah nahi chhodni padti. Negative margin `main` ki side padding wapas le leta hai.

**2. Browser ko batao ki kya dhaka hai.** Kam oonchi screen par `Tab` dabao. Bar ke peeche wala button window ke andar hi hai, isliye browser ko scroll karne ki wajah nahi dikhti. Ye line wajah deti hai:

```css
html { scroll-padding-bottom: calc(88px + env(safe-area-inset-bottom, 0px)); }
```

Number bar ki oonchai se thoda zyada hai.

**3. Safe space jodo, padding ko badlo mat.**

```css
.bar { padding-bottom: calc(12px + env(safe-area-inset-bottom, 0px)); }
```

Zyadatar phones par inset `0px` hai aur `12px` bachte hain. Gol screen par button upar aa jaata hai, aur hara rang phir bhi kinare tak jaata hai. Ye value sirf us page ko milti hai jiske viewport tag me `viewport-fit=cover` ho, aur hamare HTML me hai.

**4. Bar ko box banao.**

```css
.order { display: grid; grid-template-columns: minmax(0, 1fr) 300px; gap: 24px; align-items: start; }
.bar { position: sticky; top: 24px; }
```

`align-items: start` aasani se chhoot jaata hai. Uske bina box list jitna ooncha hota hai aur uske paas hilne ki jagah nahi bachti.

**5. Print karo.** A4 kaagaz apne margins ke beech lagbhag 720px chauda hai. `screen` shabd ke bina phone wale rules kaagaz par bhi chalte. `@media print` me ab sirf rang aur chhupane wale hisse likhne bachte hain:

```css
@media print {
  body { color: #000; background: #fff; }
  .shop-menu, .remove, .place { display: none; }
  .printed-line { display: block; }
}
```

Browser me dekho: DevTools, Rendering, emulate `print`.

## Aam galtiyan

- **`position: fixed` aur jagah nahi.** Fixed bar page me koi jagah nahi leta, isliye aakhri item uske neeche dabaa rehta hai. Use lagana ho to list ko neeche padding do. Kaagaz par wo har sheet par dobara chhapta hai.
- **`scroll-padding-bottom` nahi.** Ungli se sab theek lagta hai, `Tab` key se focus gayab ho jaata hai.
- **Khincha hua side box.** Wo list ke saath scroll hokar chala jaata hai.
- **Akela `padding-bottom: env(…)`.** Aam phone par wo 0 hai.

## Aage ki baat

- Phone tedha karne par camera left ya right me aata hai. Chaaron insets hote hain: `safe-area-inset-top`, `-right`, `-bottom` aur `-left`.
- Screen jitne oonche panel ke liye `100dvh` lo. Browser ki address bar aaye ya jaaye, wo saath badalta hai, `100vh` nahi.
- `break-inside: avoid` item ko do sheets ke beech katne nahi deta, aur `@page { margin: 12mm; }` kaagaz ke margins tay karta hai.

## Poora solution

[[code-tabs]]
