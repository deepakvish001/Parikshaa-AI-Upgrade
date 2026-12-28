## Idea

Har click upar `document` tak jaata hai. Isliye wahan ka ek listener har jagah ke clicks sunta hai, aur use bas itna poochhna hai: kya ye click box se hokar gaya? Iske liye kisi event ko rokne ki zaroorat nahi.

## Kadam-kadam

**1. Dono haalat ke liye ek function.** `hidden` aur `aria-expanded` hamesha saath badalte hain:

```js
function setOpen(open) {
  box.hidden = !open;
  button.setAttribute("aria-expanded", String(open));
}
```

**2. Click ka raasta poochho.** `event.composedPath()` un saare elements ki list hai jinse click guzarta hai, sabse andar wale se upar tak:

```js
const path = event.composedPath();
if (!path.includes(box) && !path.includes(button)) setOpen(false);
```

Ye list click shuru hote hi ban jaati hai. `Next offer` raaste me hata diya jaaye, tab bhi box usme rehta hai.

**3. Button ko alag rakho.** Uska apna listener hai, aur wahi click thodi der baad `document` par bhi pahunchta hai.

**4. `Escape`.** `document` par `keydown` suno. Box khula ho to use band karo aur `button.focus()` bulao. Warna chhupe hue box ke saath focus bhi kho jaata hai.

## Aam galtiyan

- **Button aur box par `stopPropagation`.** Box theek chalta hai, par `visits.js` 3 clicks me se sirf 1 sunta hai. Upar aur kaun sun raha hai, ye aap nahi jaante, isliye event ko rokna kam hi sahi hota hai.
- **`box.contains(event.target)`.** Jab `document` poochhta hai, purana `Next offer` box me hai hi nahi. Jawab `false` aata hai, aur har naye offer par box band ho jaata hai.
- **Button ko bahar ginna.** Wo box kholta hai, aur wahi click use turant band kar deta hai.
- **Box dekhe bina `Escape`.** Tab focus button par kood jaata hai jabki kuch khula hi nahi tha.

## Poora solution

[[code-tabs]]
