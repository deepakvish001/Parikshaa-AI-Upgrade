## Idea

Media query ek hi baat poochhti hai: screen kitni chaudi hai? Yahan ye galat sawaal hai. Tablet par side part chauda hai, usse bade laptop par patla. Isliye card ko **us box ke baare me poochhna hai jisme wo khada hai**. Jis box se poochha ja sake use container kehte hain, aur is sawaal ko container query.

## Kadam-kadam

**1. Batao ki kisse poochha ja sakta hai.**

```css
.place {
  container-type: inline-size;
}
```

`inline-size` yaani hamari likhai ki disha me width. Ab `.place` ke andar ki har cheez uski width poochh sakti hai.

**2. Poochho.** `min-width: 420px` ka matlab hai 420 ya zyada, bilkul media query jaisa:

```css
@container (min-width: 420px) {
  .hall {
    display: grid;
    grid-template-columns: 180px minmax(0, 1fr);
  }
  .hall-photo { height: 100%; }
  .hall-name { font-size: 24px; }
}
```

Picture aur text `.hall` ke do children hain, isliye wo do columns ban jaate hain. `height: 100%` pehle se diye `160px` ki jagah leta hai, aur picture apni row jitni oonchi ho jaati hai. `object-fit: cover` pehle se tha, isliye kuch pichakta nahi.

Side part ke liye koi alag line nahi, aur "Equal parts" ke liye bhi nahi. Har card apni jagah dekhta hai.

## Card apne baare me kyun nahi poochh sakta

Socho card keh sake "jab main chauda hoon, mujhe patla kar do". Tab wo patla ho gaya, isliye rule hat gaya, isliye wo phir chauda ho gaya. Iska koi ant nahi. Isiliye `@container` hamesha **upar** dekhta hai, parents me sabse paas wale container ko. Sawaal `.place` se hota hai, badalta `.hall` hai.

## Iski keemat

Isi wajah se `inline-size` wala container apni width apne content se nahi le sakta. Normal block ko width bahar se milti hai, isliye wahan kuch nahi badalta. Par jo container apne content jitna sikudta hai, jaise `float` ya bina width ka flex item, wo 0 px ka ho jaata hai. Ise ek seedhe-saade wrapper par lagao.

Container ke andar apne units bhi milte hain: `1cqi` uski width ka 1% hai, isliye `font-size: clamp(20px, 5cqi, 24px)` dheere-dheere badhta hai.

## Aam galtiyan

- **`@media (min-width: 420px)`.** Laptop par side wale cards bhi let jaate hain, aur text ke liye sirf 120 px bachte hain.
- **`.hall` par `container-type`.** Tab `.hall` ka rule apne upar container dhoondhta hai, koi milta nahi, aur card kabhi nahi letta.
- **`container-type: size`.** Ye oonchai ko bhi content se kaat deta hai. Har jagah 0 px oonchi ho jaati hai aur cards ek doosre ko dhak dete hain.
- **`width > 420px`.** Isme 420 khud shaamil nahi. `width >= 420px` ya `min-width: 420px` likho.

## Poora solution

[[code-tabs]]
