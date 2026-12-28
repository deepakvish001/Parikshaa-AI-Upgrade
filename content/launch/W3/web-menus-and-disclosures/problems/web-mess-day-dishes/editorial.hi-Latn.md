## Idea

"Ek waqt par ek khula" sunte hi man karta hai ki khule din ke liye ek variable `current` rakh lein. Pin use tod deta hai. Ab do, teen ya paanch din khule ho sakte hain, aur kaun band hoga ye har din par khud depend karta hai. Isliye kisi din ko yaad mat rakho. **Har din se poochho**: kya tum pin ho? Nahi, to band ho jao.

## Kadam-kadam

**1. Haalat page ke paas hai.** Har din pehle se batata hai ki wo khula hai ya nahi, aur pin hai ya nahi. Do chhote functions ise padhte hain, aur do likhte hain:

```js
const isOpen = (day) => !day.querySelector(".dishes").hidden;
const isPinned = (day) => day.querySelector(".pin").getAttribute("aria-pressed") === "true";
```

Isi wajah se Monday ke liye alag line nahi chahiye. Wo HTML me khula hai, aur script use dekh leti hai.

**2. Band hone ka matlab do baatein.** Band din par pin nahi hota, chahe use kisi ne bhi band kiya ho. Ye rule wahin rakho jahan band karna hota hai:

```js
function setOpen(day, open) {
  day.querySelector(".toggle").setAttribute("aria-expanded", String(open));
  day.querySelector(".dishes").hidden = !open;
  if (!open) setPinned(day, false);
}
```

**3. Din ka button.** Pehle aasaan case: khula din band hota hai, kaam khatam. Warna saare dinon par jao, jis par pin nahi use band karo, aur is din ko sabse aakhir me kholo:

```js
for (const other of days) {
  if (!isPinned(other)) setOpen(other, false);
}
setOpen(day, true);
```

Jo din pehle se band hain wo ek baar aur band hote hain. Isse kuch nahi badalta, aur code ko ek aur sawaal nahi poochhna padta.

**4. Pin button sirf pin badalta hai.** Wo kisi aur din ko nahi chhoota. Isliye pin hatane ke baad bina pin ke do din saath khule reh sakte hain. Agla din khulte hi dono band ho jaate hain.

Kya `<details name="week">` ye bina script ke kar sakta hai? Nahi. Wo ek waqt par ek khula rakhta hai, par koi chhoot nahi jaanta.

## Aam galtiyan

- **Aakhri khule din ko yaad rakhna.** Monday pin karo, Tuesday kholo, Monday ka pin hatao, Friday kholo. Variable sirf Tuesday ko jaanta hai, aur Monday hamesha khula reh jaata hai.
- **Band din par pin chhod dena.** Wo baad me khulta hai aur pin hota hai, jabki abhi kisi ne aisa nahi kaha.
- **Pin hatte hi din band kar dena.** Dishes user ki ungli ke neeche se gayab ho jaati hain.
- **`aria-expanded` sirf click wale button par badalna.** Jo din khud band hue wo ab bhi "expanded" bolte hain.

## Poora solution

[[code-tabs]]
