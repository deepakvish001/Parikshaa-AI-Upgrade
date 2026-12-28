## Idea

Component jab bhi chalta hai, use state ki apni copy milti hai, aur wo copy kabhi nahi badalti. `setLast` tumhare haath wali copy ko nahi badalta. Wo React se kehta hai ki component ko nayi copy ke saath phir chalao. Ek run me bana function usi run ki copy dekhta rehta hai, 800 ms baad bhi.

## Kadam dar kadam

**1. Set karne se pehle nayi value ko naam do.**

```jsx
const next = last + 1;
const text = `Token ${next} to ${place}`;
```

Ab is click ke paas apna token aur apna text hai. Dono saadharan constants hain.

**2. Poore click me wahi naam use karo.**

```jsx
setLast(next);
setSlip(text);
```

Yahan slip ki apni state hai. Ye sahi hai, kyunki slip abhi chuni hui jagah se nahi nikalti. Wo click ke waqt ki jagah yaad rakhti hai.

**3. Timer ko bhi wahi text do.**

```jsx
setTimeout(() => onCall(text), 800);
```

Timer wala function `text` ko yaad rakhta hai. Doosra click apna alag `next` aur alag `text` banata hai, isliye dono timer aapas me nahi milte.

## Aam galtiyan

- **`setLast` ke baad `last` padhna.** Is click me `last` abhi bhi 40 hai, isliye slip par 40 aata hai.
- **Sochna ki rukne se kaam ban jaayega.** 800 ms baad page par 41 hai, par timer wala function purane run me bana tha. Use ab bhi 40 dikhta hai.
- **Sab clicks ke liye ek hi timer.** Naya timer shuru karne se pehle purana rok dena saaf-suthra lagta hai. Par do jaldi clicks par boatman sirf token 42 sunta hai aur 41 kabhi nahi.
- **Slip ko page par abhi chuni hui jagah se likhna.** Phir Fort ke liye di gayi slip badal jaati hai jab agla insaan Market chunta hai.

## Poora solution

[[code-tabs]]
