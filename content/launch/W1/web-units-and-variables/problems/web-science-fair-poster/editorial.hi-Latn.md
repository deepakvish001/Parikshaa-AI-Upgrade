## Idea

Table ki har row values ke beech ek chhota muqabla hai: browser sabka hisaab karta hai aur ek jeet jaati hai. Kaun jeetega, ye screen ke saath badalta hai, **ek bhi breakpoint ke bina**.

## Kadam-kadam

**1. Screen ka ek hissa.** `1vw` screen ki width ka sauva hissa hai. Isliye `8vw` 800 px ki screen par 64px hai, 320 px ke chhote phone par 25.6px aur 1900 px ki screen par 152px. Beech ka theek hai, dono sire nahi.

**2. Title ke do sire.** `clamp` neeche ka sira, chaahat aur upar ka sira leta hai, isi order me:

```css
.title {
  font-size: clamp(36px, 8vw, 96px);
}
```

Title 450 px ki width (jahan 8% matlab 36px) se 1200 px (jahan 8% matlab 96px) tak badhta hai. Uske bahar wo ruka rehta hai.

**3. Sides ke liye "kam se kam".** Do values me se badi wali dono me se kisi se neeche nahi jaati:

```css
.poster {
  padding-inline: max(20px, 5vw);
}
```

400 px tak 20px jeetta hai, phir 5%. `padding-inline` ek hi line me left aur right hai.

**4. Box ke liye "zyada se zyada".** Do values me se chhoti wali dono me se kisi se aage nahi jaati:

```css
.facts {
  width: min(100%, 640px);
}
```

`100%` poster ke andar ki jagah hai. Jab wo 640 px se kam ho, to wahi jeetti hai, aur box phone me aa jaata hai.

## Aam galtiyan

- **`max` aur `min` ulte.** "Zyada se zyada 640px" sunne me `max` lagta hai, par `max(100%, 640px)` badi value leta hai. Tablet par box poora poster bhar deta hai. Phone par wo 640 px chauda ho jaata hai aur page sideways scroll hota hai. Us soch ke liye property `max-width: 640px` hai, aur wo bhi yahan sahi jawab hai.
- **Neeche ke sire ke bina `vw`.** Jis laptop par likha, wahan theek lagta hai. 320 px par title padhna mushkil hai aur text kinare ko chhoota hai.
- **Media queries se steps.** Teen sizes teen screens par sahi hain. Unke beech har jagah title zyada bada ya zyada chhota hai.
- **Text bada karne walon ko bhoolna.** Reader ne jo text size chuna hai, `vw` uske saath nahi chalta. Apne kaam me `clamp(2.25rem, 1rem + 6vw, 6rem)` jaisa mel dono ke saath badhta hai.

## Poora solution

[[code-tabs]]
