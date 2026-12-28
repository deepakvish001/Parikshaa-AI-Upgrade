## Idea

Form control ko badalne ke do tareeke hain. Sirf rang badalna ho to **browser ko apna rang do** aur drawing use hi karne do. Shape bhi badalni ho to **uski drawing band karo aur usi `input` par apni banao**. Wo asli checkbox hi rehta hai, isliye click, label, Space key aur screen reader bina script ke kaam karte rehte hain.

## Kadam-kadam

**1. Radios aur slider ka rang.**

```css
form {
  accent-color: #b3311c;
}
```

`accent-color` inherit hota hai, isliye form par ek line un sab tak pahunch jaati hai.

**2. Checkbox ko saaf karo.** `appearance: none` ke baad input ek khaali box hai, aur size, border aur background aapke haath me hain:

```css
[type="checkbox"] {
  appearance: none;
  width: 24px;
  height: 24px;
  background: #fff center / contain no-repeat;
}
```

Image ki jagah aur size yahin tay ho gaye. Image khud baad me aati hai.

**3. Har state ka ek rule.** `:checked` laal rang aur `tick.svg` jodta hai. `:disabled` uske baad aata hai aur box ko grey karta hai. Jo box dono hai use apna rule chahiye, kyunki `:disabled` tick wale box ke background par bhi apna rang chadha deta hai:

```css
[type="checkbox"]:checked:disabled {
  background-color: #83746a;
}
```

Sirf `background-color` badalta hai, isliye tick bana rehta hai.

**4. Keyboard ke liye ring.** `:focus-visible` tab sach hota hai jab browser ko lagta hai ki user ko focus dikhna chahiye. Tab ke baad wo sach hai, checkbox par click ke baad nahi.

## Aam galtiyan

- **`display: none` aur paas me banaya hua box.** Tasveer sahi hai, aur shabdon par click bhi chalta hai. Par Tab us box ko chhod kar aage nikal jaata hai, aur screen reader ko wo milta hi nahi.
- **Har `input` par `appearance: none`.** Radios aur slider ki drawing bhi chali jaati hai.
- **Band aur tick, dono saath, ko bhool jaana.** Halke grey par safed tick dikhta nahi.
- **Ring ke liye `:focus`.** Tab har mouse click ke baad bhi ring aa jaati hai.

## Poora solution

[[code-tabs]]
