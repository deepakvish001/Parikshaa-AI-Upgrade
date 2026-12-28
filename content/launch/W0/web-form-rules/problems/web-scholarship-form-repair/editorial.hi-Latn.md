## Idea

Form do tarah se jawab khota hai: browser field ko **jaanchta** nahi, ya use **bhejta** nahi. Har symptom ko in do me se ek ke neeche rakho, wajah paas hi milegi.

## Kadam-kadam

**1. Button.** `type="button"` kuchh nahi bhejta. `type="submit"` bhejta hai.

**2. Khaali applications.** Form par `novalidate` hai, jo bhejte waqt har rule band kar deta hai. Ise sirf `apply` se hatao. `lookup` me ye jaan-boojhkar hai: iske bina browser khaali sawaal rok leta, aur office jawab nahi de paata.

**3. School code.** `pattern="/[A-z]{3}-[0-9]{3}/"` me do galtiyan hain:

- Slashes JavaScript se aaye hain. HTML me wo value ka hissa hain, isliye sirf `/DWD-118/` fit hota hai.
- `[A-z]` character table me `A` se `z` tak chalta hai. Usme small letters hain, aur `_` jaise nishaan bhi.

```html
<input id="school" name="school" type="text" pattern="[A-Z]{3}-[0-9]{3}" … required>
```

**4. Student kahan rehta hai.** Radios ek group tab hain jab unka `name` ek ho. Yahan sabka alag hai, isliye wo ek doosre ko jaante nahi:

```html
<input type="radio" name="stay" value="home" required>
```

Group ke liye ek radio par `required` kaafi hai. Teeno par likho to padhna aasaan hai.

**5. Phone number** side ke box me hai, form ke bahar. `form="apply"` use jodta hai, aur tab uska `required` bhi gina jaata hai. Field ko form ke andar bhi le ja sakte ho.

**6. Scheme** `disabled` hai, aur aisa field kabhi nahi jaata. `readonly` use band rakhta hai aur bhejta bhi hai.

**7. Do lines.** `aria-describedby` me ids ki list hoti hai jinke beech **space** hota hai. Comma ke saath browser `income-who,` naam ki id dhoondhta hai, aur wo hai hi nahi:

```html
<input id="income" … aria-describedby="income-who income-paper">
```

## Aam galtiyan

- **`novalidate` har jagah se hata diya.** Application theek hua aur Check status toot gaya.
- **Sirf slashes hataye.** Ab `DWD-118` chalta hai, par `dwd-118` bhi chalta hai. Har marammat ke baad ek galat value se test karo.
- **`disabled` hataya aur uski jagah kuchh nahi rakha.** Scheme pahunchti hai, par student doosri likh sakta hai.
- **`aria-describedby` do baar likha.** Browser pehla attribute rakhta hai aur doosra chhod deta hai.

## Poora solution

[[code-tabs]]
