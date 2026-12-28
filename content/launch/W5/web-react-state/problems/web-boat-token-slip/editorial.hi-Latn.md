## Idea

Component jab bhi chalta hai, use state ki apni copy milti hai, aur wo copy kabhi nahi badalti. `setLast` tumhare haath wali copy ko nahi badalta. Wo React se kehta hai ki component ko nayi copy ke saath phir chalao. Ek run me bana function usi run ki copy dekhta rehta hai, chahe use bahut baad me call kiya jaaye.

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

**3. Runner ko bhi wahi text do.**

```jsx
sendRunner(() => onCall(text));
```

Jo function tum dete ho wo `text` ko yaad rakhta hai. Doosra click apna alag `next` aur alag `text` banata hai, isliye dono runners aapas me nahi milte.

## Aam galtiyan

- **`setLast` ke baad `last` padhna.** Is click me `last` abhi bhi 40 hai, isliye slip par 40 aata hai.
- **Sochna ki rukne se kaam ban jaayega.** Runner ke pahunchne par page par 41 hai, par uska function purane run me bana tha. Use ab bhi 40 dikhta hai.
- **Sab clicks ke liye ek hi text.** Component ke bahar ka `let text` sirf sabse nayi slip rakhta hai. Do runners raaste me hon to dono token 42 laate hain, aur boatman 41 kabhi nahi sunta.
- **Slip ko page par abhi chuni hui jagah se likhna.** Phir Fort ke liye di gayi slip badal jaati hai jab agla insaan Market chunta hai.

## Poora solution

[[code-tabs]]
