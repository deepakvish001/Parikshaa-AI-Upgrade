## Action ka jawab

`useActionState(register, EMPTY)` form bhejne par action ko call karta hai aur jo wapas mila use rakhta hai. Action ko sabse pehle ek aur cheez milti hai: isse pehle wala jawab. Yahan jawab me har field ka message, likha hua text aur thank you hai. Form wahi dikhata hai jo aakhri jawab kehta hai. Theek ki hui galti ka message apne aap hat jaata hai, kyunki har jawab khaali `errors` se shuru hota hai.

## Fields khaali kyun ho jaate hain

Action ke baad React form ko reset karta hai, jaise browser form bhejne ke baad karta hai. Tab field apne `defaultValue` par laut jaata hai. Isliye jawab likha hua text saath laata hai, aur har field use `defaultValue` me leta hai. Sahi form ke baad wo text khaali hota hai, to field bhi khaali.

`<select>` apna `defaultValue` sirf pehli baar bante waqt padhta hai. `key={state.typed.group}` se nayi value par naya select banta hai, jo sahi option par shuru hota hai. Choice ko `useState` me rakhne se yahan kaam nahi banta: reset page par select ko badal deta hai, aur React ko likhne ke liye koi nayi value nahi dikhti.

## Script se pehle

Slow phone par HTML script se kai second pehle aa jaata hai. React server action ko HTML me ek normal form ki tarah likhta hai jo `POST` se jaata hai, aur jawab poore page ki tarah aata hai. Ye tabhi chalta hai jab `action` server ka function ho, ya wo jo `useActionState` ne usse banaya. Uske upar hamara apna function sirf browser me rehta hai, aur script aane tak button kuch nahi karta.

[[code-tabs]]

## Jinhe laal rang nahi dikhta

`aria-invalid` batata hai ki field galat hai, aur `aria-describedby` message ko usse jodta hai. Phir field par focus aate hi screen reader dono padhta hai.
