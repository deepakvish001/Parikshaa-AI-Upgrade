## Idea

Screen reader wahi padhta hai jis par focus hai. Page par kahin aur aaya message use pata nahi chalta, jab tak uska element **live region** na ho. Aise element ko reader milte hi dekhna shuru karta hai, aur andar ka text badalne par bolta hai. Isliye pehle region aana chahiye, shabd baad me.

## Kadam-kadam

**1. Dono regions HTML me rakho, khaali.**

```html
<p id="done" role="status"></p>
<p id="problem" role="alert"></p>
```

`role="status"` polite hai: reader apna vaakya poora karta hai, phir bolta hai. `role="alert"` assertive hai: wo beech me bolta hai. Doosra tabhi lo jab rukne se nuksaan ho. Booking na hona aisa hi case hai, kyunki insaan shayad page chhod hi raha ho.

**2. Har tarah ki khabar ko ek function do.**

```js
function tellDone(text) {
  tries = 0;
  problem.textContent = "";
  done.textContent = text;
}
```

Jis jagah ye region bolta hai, wahin doosra khaali hota hai. Isliye do ulte message kabhi saath nahi dikh sakte. Region khaali karna chup rehta hai.

**3. Usi message ko naya banao.** Region tab sunaai deta hai jab uska text **badalta** hai. Doosre inkaar ke shabd bilkul wahi hon to kai readers kuch nahi bolte, aur insaan sochta hai button kharab hai. Ek number jiska matlab ho, ise suljha deta hai:

```js
function tellProblem(reason) {
  tries += 1;
  done.textContent = "";
  problem.textContent = `Try ${tries}: ${reason}`;
}
```

Bookings ka apna number pehle se hai, isliye ek hi consumer ki do bookings bhi alag hain. Kuch pages region ko khaali karke thodi der baad bharte hain. Usme timer lagta hai, aur galti aasaan hai.

## Aam galtiyan

- **Region ko message ke saath hi banana.** Reader ne use khaali dekha hi nahi, isliye kai readers ke liye kuch badla nahi. Screen perfect dikhti hai, aur box `What is heard` chup rehta hai.
- **Zaroorat tak region chhupana.** `hidden` ya `display: none` ke saath wo reader ke liye hai hi nahi. Use page me rehne do; khaali paragraph kisi ko pareshaan nahi karta.
- **Har cheez ke liye `role="alert"`.** Tab achhi khabar bhi chalte vaakya ko kaatti hai. Jaldi hi koi nahi sunta.
- **Tries jo kabhi wapas nahi jaate.** Booking ke baad nayi galti phir pehla try hai.

## Poora solution

[[code-tabs]]
