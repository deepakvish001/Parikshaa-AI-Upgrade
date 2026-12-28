## Idea

Do tags ke beech ka text pakka hota hai, badalta nahi. Wahan koi value chahiye to braces kholo: unke andar JSX phir se JavaScript hai. React us tukde ki value nikaalta hai aur page par rakh deta hai. Component jab bhi chalta hai ye dobara hota hai, isliye board naav ke saath badal sakta hai.

## Kadam dar kadam

**1. Seedhi values lagao.** `boat` ek object hai, isliye har value `boat.` aur uska naam hai:

```jsx
<h2>{boat.name}</h2>
<p className="time">{boat.time}</p>
```

**2. Text aur value saath me.** Jo nahi badalta wo braces ke bahar likha jaata hai:

```jsx
<p className="seats">Seats left: {boat.seats}</p>
```

Number 0 bhi dikhta hai, isliye bhari hui naav par `Seats left: 0` aata hai.

**3. Daam nikaalo.** Braces me koi bhi expression chalta hai, yaani jiski bhi ek value ho:

```jsx
<p className="family">Family of four: ₹{boat.fare * 4}</p>
```

Ganga Lehar ke liye ye 40 × 4 = 160 hai, Moti Rani ke liye 55 × 4 = 220. `if` ya `for` ki koi value nahi hoti, isliye wo braces me nahi aa sakte.

**4. Next boat dabao.** `main.jsx` agli naav ko `boat` me rakhti hai aur `<GhatBoard />` ko phir se banati hai. Function dobara chalta hai, `boat` ko dobara padhta hai, aur chaaron lines badal jaati hain.

## Aam galtiyan

- **File me sabse upar values padh lena.** Function ke upar `const name = boat.name;` sirf ek baar chalta hai, jab page khulta hai. Pehli naav sahi hai, phir board kabhi nahi badalta. Wahi line function ke andar ho to theek hai.
- **Braces me quotes.** `{"boat.name"}` ek text hai, isliye board par boat.name hi likha aata hai.
- **`{ }` ki jagah `${ }`.** Dollar ka nishaan JavaScript ke template strings ka hai. JSX me wo bas ek aur akshar hai, aur board par ₹$160 aata hai.
- **`₹160` haath se likhna.** Wo sirf pehli naav ke liye sahi hai.

## Poora solution

[[code-tabs]]
