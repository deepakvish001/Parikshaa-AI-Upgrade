## Idea

Cards kabhi nahi badalte. Screen ke saath sirf ek cheez badalti hai: **board me kitne columns hain**. Isliye poora jawab ek grid hai, aur do jagah jahan columns ki ginti badli jaati hai.

## Kadam-kadam

**1. Phone se shuru karo.** Jis grid me columns nahi likhe, usme theek ek column hota hai. Gap ek hi baar likha jaata hai aur har width par sahi rehta hai:

```css
.board {
  display: grid;
  gap: 16px;
}
```

`gap` jagah cards ke beech dalta hai, aur kahin nahi. Isiliye bahari kinare saaf rehte hain.

**2. Jagah ho tab columns badhao.** `min-width: 600px` ka matlab hai "600 ya zyada", isliye badlaav 600 par aata hai, 601 par nahi:

```css
@media (min-width: 600px) {
  .board { grid-template-columns: repeat(2, minmax(0, 1fr)); }
}
@media (min-width: 960px) {
  .board { grid-template-columns: repeat(4, minmax(0, 1fr)); }
}
```

`1fr` khaali width ka ek hissa hai. Gaps nikaalne ke baad har column ko ek hissa milta hai, isliye wo barabar hain aur board bhar dete hain. `minmax(0, 1fr)` ek vaada aur jodta hai: koi lamba shabd apne column ko uske hisse se chauda nahi kar sakta.

**3. Hamesha badhne se roko.** Hall ki badi screen par 400 px ke cards khaali lagte hain:

```css
.board {
  max-width: 1120px;
  margin: 0 auto;
}
```

`auto` margins bachi hui jagah baant lete hain, isliye board beech me khada hota hai.

**4. Barabar oonchai muft hai.** Grid ke items apne aap apni row jitne oonche ho jaate hain.

## Aam galtiyan

- **Pixels me columns.** `repeat(4, 260px)` ek laptop par baithta hai. Agle par right me khaali jagah rehti hai, ya page sideways scroll karta hai.
- **Phone ke liye `max-width: 600px`.** Isme 600 khud shaamil hai, isliye tablet ka layout ek pixel der se aata hai. `min-width` ke saath chhote se bade ki taraf jaane par ye galti nahi hoti.
- **Har card par margin.** Do padosi milkar double jagah bana dete hain, aur kinaron par bhi jagah aa jaati hai.
- **`auto-fit`.** Jab kitne bhi columns chalein tab ye achha tool hai. Yahan 1, 2 ya 4 chahiye, aur `auto-fit` beech me 3 bana deta hai.

## Poora solution

[[code-tabs]]
