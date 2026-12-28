## Idea

Har switch apni haalat khud jaanta hai: wo button par hi likhi hai, `aria-pressed` me. Isliye alag variable ki zaroorat nahi. Click us ek button ki haalat **padhta** hai, ulta likhta hai, aur phir total saare switches se dobara nikaala jaata hai.

## Kadam-kadam

**1. Poochho ki switch on hai ya nahi.** Attribute hamesha text hota hai. Text `"false"` khaali nahi hai, isliye JavaScript use true maanta hai. Isi wajah se hum compare karte hain:

```js
const isOn = (button) => button.getAttribute("aria-pressed") === "true";
```

Ab `isOn(button)` asli `true` ya `false` hai, aur `!` use ulta kar deta hai.

**2. Har switch ko apna listener do.** Saare switches par ek-ek karke chalo. Har chakkar me `button` unme se ek hota hai, aur andar wala function yaad rakhta hai ki kaunsa:

```js
for (const button of switches) {
  button.addEventListener("click", () => {
    button.setAttribute("aria-pressed", String(!isOn(button)));
    showPower();
  });
}
```

`String(…)` phir se text banata hai, kyunki attribute me text hi rehta hai.

**3. Total shuru se nikaalo.** `showPower` 0 se shuru karta hai, saare switches par chalta hai aur jo on hain unke watt jodta hai. `dataset.watts` bhi text hai, isliye jodne se pehle `Number` aata hai.

Sirf 70 jodna ya 70 ghatana kyun nahi? Wo chal sakta hai, par tab shuru ka total pata hona chahiye, aur lamp to tumhare aane se pehle hi on tha. Dobara ginna hamesha sahi hota hai.

## Aam galtiyan

- **`if (button.getAttribute("aria-pressed"))`.** `"true"` aur `"false"` dono is test me paas ho jaate hain, isliye fan kabhi on nahi hota.
- **Sabke liye ek hi variable `on`.** Fan on karo, phir tube light par click karo: variable pehle se "on" keh raha hai, isliye tube light on hone ke bajay off hoti hai.
- **0 se shuru hone wala total.** Night lamp chhoot jaata hai, aur akela fan 75 ki jagah 70 dikhata hai.
- **Naam badal kar "Fan on" karna.** Attribute ki wajah se screen reader pehle hi "Fan, pressed" bolta hai. Dono ho to log do baar sunte hain, aur "Fan off, not pressed" to paheli hai.

## Poora solution

[[code-tabs]]
