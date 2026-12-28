## Idea

Ek list, do shakal, ek state. List HTML me ek hi baar likhi hai. State, yaani khula ya band, bhi ek hi baar likhi hai: `aria-expanded` me. Script state badalti hai aur look ko kabhi nahi chhooti. State kaisi dikhegi, aur kis width par uska matlab hai, ye stylesheet tay karti hai.

## Kadam-kadam

**1. CSS ko state padhne do.** Button aur list padosi hain, isliye `+` ek se doosre tak pahunchta hai:

```css
@media (width < 760px) {
  .menu-button[aria-expanded="false"] + .menu { display: none; }
}
```

Poori chaal yahi hai. Links chhupane wala rule sirf chhoti screen par hota hai. Badi screen par state kuch bhi kahe, links rehte hain. `display: none` unhe `Tab` key aur screen reader se bhi hata deta hai.

**2. Har width ko uski shakal do.** `width < 760px` aur `width >= 760px` ke beech koi khaali jagah nahi bachti, 759.5px par bhi nahi, jo page zoom karne par ho sakta hai:

```css
@media (width >= 760px) {
  .menu-button { display: none; }
  .menu { display: flex; gap: 4px; }
}
```

**3. Do chhote functions state sambhalte hain.** Script me baaki sab inhi ko bulata hai:

```js
const isOpen = () => button.getAttribute("aria-expanded") === "true";
const setOpen = (open) => button.setAttribute("aria-expanded", String(open));
```

**4. Link par band karo.** List par ek listener saare links ke liye kaafi hai, kyunki click upar tak jaata hai. `preventDefault()` mat bulao, warna page wahin ruka rahega. `setOpen(false)` likho, toggle nahi: chaudi row me menu pehle se band hai, aur toggle `"true"` likh dega jabki kuch khula hi nahi.

**5. Escape par band karo, aur focus lautao:**

```js
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && isOpen()) {
    setOpen(false);
    button.focus();
  }
});
```

`display: none` wala link focus nahi rakh sakta. `button.focus()` ke bina keyboard wale ko pata nahi chalta ki wo kahan hai. `isOpen()` ki jaanch bhi zaroori hai: jab kuch khula hi nahi tha, tab Escape ko focus nahi kheenchna chahiye.

**6. Width ko suno, har resize ko nahi.** `matchMedia()` ki query `change` tabhi bhejti hai jab uska jawab badalta hai, yaani 760px par ek baar, har pixel par nahi:

```js
wide.addEventListener("change", () => setOpen(false));
```

## Aam galtiyan

- **Script `menu.style.display` set karti hai.** Inline style tumhari stylesheet se zyada taakatwar hai. Phone par menu band karo, phone ghumao, aur chaude page par menu hi nahi.
- **Sirf `opacity: 0`, ya panel ko screen se bahar khiska dena.** Aankh ko kuch nahi dikhta, par `Tab` key paanch gayab links se guzarti hai. Panel ko fade karna ho to `opacity` ke saath `visibility` bhi badlo.
- **Look ke liye class, aur `aria-expanded` bhool gaye.** Ab do states hain aur ek galat hai: menu khula hai aur screen reader "collapsed" bolta hai.
- **HTML me do menu**, har width ke liye ek. Phir har naya link do baar jodna padta hai, aur kisi din koi bhool jaata hai.

## Poora solution

[[code-tabs]]
