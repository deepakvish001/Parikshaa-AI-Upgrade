## Idea

Click ko sunna tum jaante ho. Text field ek aur baat batata hai: ki uska text badal gaya. Jab bhi aisa ho, poora text dobara padho aur jersey par likh do. Ek-ek akshar jodne ki zaroorat nahi hai.

## Kadam-kadam

**1. Field ko suno.** Event ka naam `input` hai. Wo text ke har badlaav ke baad aata hai: koi key, koi akshar mitna, ya paste.

```js
field.addEventListener("input", showName);
```

Hum function ka naam dete hain, bina `()` ke. Browser use baad me bulata hai, har badlaav par ek baar.

**2. Field ko function ke andar padho.** `field.value` us pal ka text hai jab tum poochhte ho. `showName` ke andar poochho, to jawab hamesha taaza hoga.

```js
const name = field.value.trim();
```

`trim()` wahi text deta hai, bas dono siron ke spaces ke bina. `"  Asha "` ban jaata hai `"Asha"`, par `"M S Rao"` ke beech ke spaces rehte hain. Sirf spaces wala text `""` ban jaata hai, isliye "khaali" aur "sirf spaces" ab ek hi case hain.

**3. Chuno ki kya dikhana hai.**

```js
backName.textContent = name === "" ? "YOUR NAME" : name;
```

Naam khaali ho to jersey par `YOUR NAME` aata hai; nahi to naam aata hai.

## Aam galtiyan

- **`change` event.** Naam se sahi lagta hai, par wo tab tak rukta hai jab tak player field na chhode ya Enter na dabaye. Type karte waqt jersey waisi ki waisi rehti hai.
- **Value ko upar, ek hi baar padhna.** `const name = field.value` us pal ka text rakhta hai jab page khula, yaani khaali. Wo field ke saath nahi badalta.
- **Khaali field bhoolna.** Naam mita diya, aur jersey `YOUR NAME` kehne ke bajay khaali reh gayi.
- **`trim()` nahi lagaya.** Space bar teen baar dabao, aur jersey par aisa naam aata hai jo kisi ko dikhta hi nahi.

## Poora solution

[[code-tabs]]
