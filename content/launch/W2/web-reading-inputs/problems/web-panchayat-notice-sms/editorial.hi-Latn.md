## Idea

Teen cheezein text par tiki hain: line ke shabd, uska rang aur button. Isliye ek function likho, `update`, jo text padhe aur teeno ko set kare. Phir dhyaan rakho ki text **jis bhi tarah** badle, wo uske baad chale. Yahan do tareeke hain: clerk type karta hai, ya tumhari apni script box me taiyaar notice daalti hai.

## Kadam-kadam

**1. Limit se ginti milao.** Text ko apni length pata hoti hai. Phir ek hi ghataav dono sawaalon ka jawab deta hai:

```js
const over = text.length - LIMIT;
left.textContent = over > 0 ? `${over} too many` : `${-over} left`;
```

163 characters par `over` 3 hai. 148 par wo −12 hai, aur `-over` use 12 bana deta hai. 160 par wo 0 hai, yaani abhi bhi aa jaata hai.

**2. Rang aur button usi number se set karo.**

```js
left.classList.toggle("over", over > 0);
send.disabled = over > 0 || text.trim() === "";
```

`trim()` sirf is sawaal ke liye hai: "bhejne ko kuch hai bhi?" Ginti poore text ki hoti hai, kyunki SMS me spaces bhi jagah lete hain.

**3. Type karte waqt chalao.** `notice.addEventListener("input", update)`. `textarea` ke paas bhi `value` aur `input` event hote hain, ek line wale field ki tarah.

**4. Taiyaar notice ke baad chalao.** `input` event batata hai ki **insaan** ne kya kiya. Jab script `value` me likhti hai, koi event nahi aata. Isliye function hum khud bulate hain:

```js
notice.value = template.dataset.text;
update();
```

## Aam galtiyan

- **Us event ka intezaar jo aata hi nahi.** Taiyaar notice box me aa gaya, par pehli key tak line `160 left` hi kehti hai aur Send grey rehta hai.
- **Text ko limit par kaat dena.** Paste kiye notice ka aakhri hissa chupchaap gayab ho jaata hai. `3 too many` dikhao, to clerk khud chunta hai ki kya hatana hai.
- **Poore bhare SMS ko rokna.** `over >= 0` theek 160 par bhi button band kar deta hai. Limit wale number ko hamesha aazmao.
- **Sirf khaali text ki jaanch.** Teen spaces khaali nahi hote, isliye 240 gharon ko khaali SMS chala jaata hai.

## Poora solution

[[code-tabs]]
