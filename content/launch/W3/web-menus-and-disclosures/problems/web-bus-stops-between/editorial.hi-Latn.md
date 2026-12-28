## Idea

Khulne wale hisse ki ek hi baat hoti hai: khula ya band. Page par teen cheezein ise dikhati hain: list, button ka text, aur `aria-expanded`. Agar teen alag lines inhe teen alag waqt par badlein, to ek din wo aapas me nahi milengi. Isliye **ek function likho jo teenon ko** ek hi value se set kare.

## Kadam-kadam

**1. Har button ko uski list se jodo.** HTML pehle se batata hai ki kaunsi list kis button ki hai:

```js
for (const button of buttons) {
  const list = document.getElementById(button.getAttribute("aria-controls"));
```

Loop ke har chakkar me `button` aur `list` naye bante hain. Pehle route ki apni jodi hai aur doosre ki apni, isliye routes aapas me mil nahi sakte.

**2. Ek function haalat dikhata hai.**

```js
function show(open) {
  list.hidden = !open;
  button.setAttribute("aria-expanded", String(open));
  button.textContent = open ? "Hide stops" : `Show ${list.children.length} stops between`;
}
```

`list.children.length` wahi stops ginta hai jo sach me list me hain. Kal HTML me ek stop jodo, button phir bhi sahi rahega.

**3. Use do jagah chalao.** Ek baar shuru me, taaki button ko uska number mile, aur phir har click par:

```js
button.addEventListener("click", () => show(list.hidden));
show(false);
```

`show(list.hidden)` ko dekho. List abhi chhupi hai to use khulna chahiye, yaani `hidden` theek wahi value hai jo humein chahiye. Page khud haalat yaad rakhta hai, alag variable nahi chahiye.

**4. Keyboard muft me milta hai.** Ye asli `<button>` hai, isliye `Enter` aur `Space` click ban jaate hain. `<div>` hota to ye sab aapko likhna padta.

## Aam galtiyan

- **Poore page ke liye ek `open` variable.** Route 12 kholo, phir route 7A par click karo: variable `false` ho jaata hai, aur lagta hai click ne kuch kiya hi nahi. Akela route hamesha chalta hai, isliye do par test karo.
- **Click me `document.querySelector(".between")`.** Ye hamesha pehli list dhoondhta hai. Tab route 7A ka button route 12 ke stops kholta hai.
- **List aur text badalna, par `aria-expanded` nahi.** Screen par sab theek lagta hai. Screen reader ab bhi "collapsed" bolta hai.
- **Ginti type kar dena.** Aaj sahi hai, route ke agle badlaav ke baad galat.

## Poora solution

[[code-tabs]]
