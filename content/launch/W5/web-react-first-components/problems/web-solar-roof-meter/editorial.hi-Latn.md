## Idea

Page ka zyadatar roop style sheet me rehta hai. Par jo chaudai data se aati hai wo wahan nahi reh sakti, kyunki style sheet ko wo number pata nahi. Uske liye `style` hai, aur JSX me wo ek object leta hai: baayein naam, daayein value.

## Kadam dar kadam

**1. Braces ke do jode.** Bahar wala joda kehta hai "yahan se JavaScript shuru", jaise JSX ki kisi bhi value me. Andar wala joda ek saadharan object hai.

```jsx
<div className="track" style={{ width: 280 }}>
```

React seedhe number me `px` jod deta hai, isliye track 280 pixels chauda hai.

**2. Bar.** Percent pixels ka number nahi hai, isliye use text hona padta hai. Number aur nishaan ko jodo:

```jsx
<div className="bar" style={{ width: `${today.percent}%`, backgroundColor: today.colour }}></div>
```

`today.percent + "%"` se bhi wahi text banta hai.

**3. Data ko function ke andar padho.** Page jab bhi draw hota hai function chalta hai, isliye use naya din milta hai.

## Aam galtiyan

- **`width: today.percent`.** React 62 ko 62 pixels padhta hai, 62% nahi. Bar dikhta hai aur number ke saath badhta bhi hai, isliye ye aasaani se chhoot jaata hai. Thursday ko, 100 par, wo track ka lagbhag ek tihaai hi bharta hai.
- **Background ke liye `color`.** `color` text ko rangta hai, aur bar me text hai hi nahi. Wo dikhta hi nahi.
- **Style ek hi baar, function ke upar banana.** Wo line sirf ek baar chalti hai, jab file load hoti hai. Naam Tuesday ho jaata hai aur bar Monday hi dikhata hai.
- **`"62%"` haath se likhna.** Sirf Monday ko sahi.

Quotes me hyphen wala naam, `"background-color"`, browser me chal to jaata hai, par development wala React us par warning deta hai. `backgroundColor` hi likho.

## Poora solution

[[code-tabs]]
