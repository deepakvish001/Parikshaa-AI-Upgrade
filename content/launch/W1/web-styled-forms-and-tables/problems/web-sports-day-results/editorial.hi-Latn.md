## Idea

Sticky cell apni table ke saath chalta hai jab tak kisi kinare tak na pahunche, aur wahan ruk jaata hai. Kaun sa kinara? **Sabse paas wale us ancestor ka jiska `overflow`, `visible` nahi hai**. Isliye pehle ek scroll hone wala box chahiye, aur phir us box aur cell ke beech kisi ka apna `overflow` nahi hona chahiye.

## Kadam-kadam

**1. Box.** `max-height` ek limit hai, oonchai nahi. Chhoti table ka box chhota hi rehta hai:

```css
.box {
  max-height: 336px;
  overflow: auto;
}
```

**2. Headings.**

```css
thead th {
  position: sticky;
  top: 0;
  background: #1f1f24;
}
```

Wo phir bhi scroll ho jaati hain. `table` par diya hua `overflow: hidden` gol kono ke liye tha. Isse table hi sabse paas wala aisa ancestor ban jaati hai, aur table khud kabhi scroll nahi hoti. Use hata do; `.box` ke kone gol hain aur ab wahi kaat-ta hai.

**3. Background.** Gehra rang row par tha, par row scroll ho jaati hai. Sirf cells rukte hain, isliye rang unhe khud chahiye.

**4. Line.** `border-collapse: collapse` me do padosi cells ek border baant-te hain, aur use table banati hai. Wo sticky cell ke saath nahi chalta. Alag borders me har cell apna border rakhta hai:

```css
table {
  border-collapse: separate;
  border-spacing: 0;
}
```

`border-spacing: 0` un chhote gaps ko hata deta hai jo alag borders ke saath aate hain.

## Aam galtiyan

- **Table par `overflow: hidden` chhod dena.** `sticky` toota hua lagta hai, jabki cells ka rule sahi hai.
- **Saanjhe borders.** Peeli line shuru me dikhti hai aur pehle scroll ke baad gayab.
- **Rang sirf row par.** Naam aur headings ek doosre ke upar chhap jaate hain.
- **`height: 336px`.** Staff table me do rows hain aur bahut saari khaali jagah.

## Poora solution

[[code-tabs]]
