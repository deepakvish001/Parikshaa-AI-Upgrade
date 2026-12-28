## Idea

Form page aur insaan ke beech ki baat-cheet hai. Har field ko bata paana chahiye ki wo kya poochh raha hai, us insaan ko bhi jo page dekh nahi sakta. HTML me ye kaam `<label>` ka hai, aur group ke liye `<legend>` ka.

## Kadam-kadam

**1. Har label ko uske field se jodo.** Field ko ek `id` do, aur wahi shabd label ke `for` me likho:

```html
<label for="student">Your name</label>
<input id="student" name="student" type="text" required>
```

Ab shabdon par click karne se cursor field me jaata hai, aur screen reader kehta hai "Your name, required". `name` alag cheez hai: wo key hai jo server ko milti hai.

**2. Sahi element chuno.** Ek chhoti line `<input>` hai. Kuch pakke options `<select>` hain. Lamba text `<textarea>` hai, aur `maxlength="200"` use 200 characters par rok deta hai.

**3. Radio buttons ka group banao.** Ek jaisa `name="rating"` hi unhe ek choice banata hai. Sawaal poore group ka hai, isliye wo `<legend>` me jaata hai:

```html
<fieldset>
  <legend>How was the food?</legend>
  <label><input type="radio" name="rating" value="good"> Good</label>
  <label><input type="radio" name="rating" value="okay"> Okay</label>
  <label><input type="radio" name="rating" value="bad"> Bad</label>
</fieldset>
```

Yahan har radio apne label ke andar hai. Isse dono bina `id` ke jud jaate hain, aur phone par tap karne ki jagah badi ho jaati hai.

**4. Aakhir me submit button.** Form ke andar `type="submit"` tab bhi kaam karta hai jab koi name field me Enter dabaye.

## Aam galtiyan

- **Label ki jagah placeholder.** Wo pehle akshar ke saath gayab ho jaata hai, phir dikhta hi nahi ki field kis liye tha.
- **Har radio par alag `name`.** Tab `Good` aur `Bad` dono chune ja sakte hain.
- **Sawaal ek bold paragraph me.** Dekhne me sahi lagta hai, par screen reader sirf "Good, radio button" kehta hai, aur pata nahi chalta ki kya good hai.
- **Aisa `for` jo kisi `id` se nahi milta.** Page koi error nahi dikhata; har label par ek baar click karke dekho.

## Poora solution

[[code-tabs]]
