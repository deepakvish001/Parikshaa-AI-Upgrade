## Idea

Input tees se zyada attributes le sakta hai. Jo component un sabki list banaye wo lamba hota hai, aur phir bhi ek din wahi chhoota hua chahiye hota hai. Isliye `Field` sirf un props ka naam leta hai jo wo khud use karta hai, aur baaki bina dekhe aage de deta hai. Dhyan un par dena hai jo dono taraf chahiye: yahan class.

## Kadam dar kadam

**1. Jo khud use karte ho use nikaal lo.** Baaki saare props `rest` me jama ho jaate hain:

```jsx
export default function Field({ label, hint, id, className = "", ...rest }) {
```

`label` aur `hint` nikaal liye, isliye wo ab `rest` me nahi hain aur input par ja hi nahi sakte.

**2. Label ko input se jodo.** Label par `htmlFor={id}`, input par `id={id}`. `id` ko humne `rest` se nikaala tha, isliye use haath se wapas dena padta hai.

**3. Rest ko faila do aur classes ko jodo.**

```jsx
<input {...rest} id={id} className={`box ${className}`} />
```

`{...rest}` har prop ko aise likhta hai jaise tumne wahin type kiya ho. Tag me ek naam do baar ho to baad wala jeetta hai. Default `""` un fields ke liye hai jinme `className` nahi; uske bina unki class `box undefined` ho jaati.

## Aam galtiyan

- **`<input className="box" {...rest} />`** jab `className` abhi `rest` me hi hai. Form ki class baad me aati hai aur jeetti hai, isliye `Card number` ki line aur rang chala jaata hai.
- **`<input {...rest} className="box" />`.** Ab hamari jeetti hai aur unki kho jaati hai: card number khule akshar me nahi dikhta. Order badalne se kaam nahi chalta. Dono ko jodna padta hai.
- **`<input {...props} />`.** Sab kuch aage jaata hai, `label` aur `hint` bhi. Page sahi dikhta hai, par input par `hint="…"` laga hai, jise HTML jaanta hi nahi.
- **Ek-ek karke.** `type={type}`, `name={name}`, aur aage bhi: ye tab tak chalta hai jab tak `readOnly` nahi aata. Phir koi bhi ration shop ke upar likh sakta hai.
- **`{...rest}` bahar wale `<div>` par.** Phir `id` aur `type` dibbe par hote hain, aur input ke paas kuch nahi.

## Poora solution

[[code-tabs]]
