## Idea

Kya chuna gaya hai, ye form ko pehle se yaad hai: har radio button aur checkbox ke liye browser ye khud karta hai. Isliye apni alag list mat rakho. Har badlaav ke baad form se poochho "abhi kya chuna hua hai?" aur jawab se line aur total likh do.

## Kadam-kadam

**1. Chune hue inputs maango.** Selector me `:checked` ka matlab hai "is pal chuna hua". Radio button aur checkbox, dono par ye ek jaisa chalta hai:

```js
const chosen = [...form.querySelectorAll("input:checked")];
```

`querySelectorAll` page ko upar se neeche dekhta hai. Isliye pehle thali aati hai aur phir extras page ke order me, chahe click kisi par bhi pehle hua ho.

**2. Daam jodo.** `dataset` se hamesha text milta hai, isliye use number banao:

```js
let sum = 0;
for (const input of chosen) sum += Number(input.dataset.price);
```

**3. Dono text likho.** `map` naam nikaalta hai aur `join(" + ")` plus sirf unke **beech** me lagata hai. Ek thali ho aur koi extra na ho, to plus aata hi nahi.

**4. `change` ko suno.** Text field ke liye humne `input` liya tha, kyunki `change` der se aata tha. Radio button aur checkbox me kuch aadha type kiya hua nahi hota, aur `change` usi pal aata hai jab kuch chuna ya hataya jaye, mouse se ya keyboard se.

**5. Ek baar `update()` khud bulao.** Page khulte waqt kisi ne abhi kuch chuna nahi, isliye koi event nahi aata. Script ki aakhri line pehla jawab bhar deti hai.

## Aam galtiyan

- **Pehle badlaav ka intezaar.** Page khulta hai, plate par paneer thali hai aur uske saath koi daam nahi.
- **`input:checked` ki jagah `input[checked]`.** `checked` attribute sirf wo hai jo HTML ne shuru me kaha tha. Click karne par wo nahi badalta, isliye order kabhi nahi badalta.
- **Text ko jodna.** `"95" + "5"` hota hai `"955"`. Kaafi mehnga lunch.
- **Extras ki apni list.** List me daale gaye naam clicks ke order me hote hain. Jo Curd se pehle Gulab jamun par tick kare, use statement se alag line milti hai.

## Poora solution

[[code-tabs]]
