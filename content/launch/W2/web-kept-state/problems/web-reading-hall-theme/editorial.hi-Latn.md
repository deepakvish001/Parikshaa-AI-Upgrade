## Idea

Page chhodte hi wo sab bhool jaata hai. `localStorage` nahi bhoolta: wo is site ke liye, isi phone par, ek naam ke neeche text rakhta hai. Isliye do pal ke liye code likhna hai. **Jab reader chunta hai**, light lagao aur word save karo. **Jab page khulta hai**, word padho aur light phir lagao.

Light lagana dono baar ek hi kaam hai, isliye uska ek function banta hai.

## Kadam-kadam

**1. Ek function poori light lagata hai.** Rang `data-theme` se aate hain, aur radio ko unse sehmat hona chahiye:

```js
function setLight(name) {
  document.documentElement.dataset.theme = name;
  for (const light of lights) light.checked = light.value === name;
}
```

`document.documentElement` hi `<html>` element hai, aur `dataset.theme` `data-theme` attribute likhta hai.

**2. Choice hote hi save karo.** Radio button chuna jaaye to `change` bhejta hai, mouse se ho ya arrow key se:

```js
light.addEventListener("change", () => {
  setLight(light.value);
  localStorage.setItem(KEY, light.value);
});
```

**3. Page khulne par padho.** Pehli visit par key ke neeche kuch nahi hota, aur `getItem` `null` deta hai. `??` uski jagah `day` rakh deta hai:

```js
setLight(localStorage.getItem(KEY) ?? "day");
```

Ye line file ke ant me hai, har listener ke bahar, isliye page har baar khulne par ek baar chalti hai.

## Aam galtiyan

- **Save karna par kabhi na padhna.** Panel `night` dikhata hai, sab theek lagta hai, aur agli visit phir safed hoti hai. Save karna yaad rakhne ka sirf aadha kaam hai.
- **Rang wapas laana par radio nahi.** Page dark hai aur control Day bolta hai.
- **Default na dena.** `?? "day"` ke bina pehle visitor ko `data-theme="null"` milta hai.
- **`<body>` par likhna.** CSS attribute ko `<html>` par dhoondhta hai, isliye kuch nahi badalta.

## Poora solution

[[code-tabs]]
