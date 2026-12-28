## Idea

Component jab bhi chalta hai, use apna `rupees` milta hai, aur us run ke andar wo number kabhi nahi badalta. Jo sikka ₹0 par daala gaya, wo baad me andar girte waqt bhi ₹0 hi dekhta hai. Isliye React ko naya total mat batao. Use batao ki **pichhli value se agli kaise nikalti hai**.

## Kadam dar kadam

**1. Dekho ki sikka kahan khota hai.** Starter kehta hai:

```jsx
fall(() => setRupees(rupees + value));
```

Teeno sikke ek saath daalo aur gullak hilao: wo `0 + 1`, `0 + 2` aur `0 + 5` nikaalte hain. Aakhri jeet jaata hai: `₹5`, na ki `₹8`.

**2. Setter ko ek function do.**

```jsx
setRupees((rupees) => rupees + value);
```

React ise sabse nayi value ke saath call karta hai. Ab teeno sikke `0 + 1`, `1 + 2` aur `3 + 5` nikaalte hain. Teen alag clicks ke sikke bhi isi tarah safe hain.

**3. Sikke bhi gino.** Sikkon ki ginti rupayon se nahi nikalti, kyunki ₹5 ek sikka bhi ho sakta hai aur paanch bhi. Isliye uski apni state hai, aur wo usi jagah badalti hai:

```jsx
setCoins((coins) => coins + 1);
```

**4. Teen sikkon wala button seedha rehta hai.** Wo `drop` ko teen baar call karta hai. Koi alag jod nahi chahiye, kyunki har sikka apna dhyaan khud rakhta hai.

## Aam galtiyan

- **Sirf teen sikkon wala button theek kiya.** Ek baar me ₹8 jodna us button ke liye sahi hai, par do clicks ke do atke sikkon me se ek ab bhi kho jaata hai.
- **Ek setter purana hi reh gaya.** Rupaye sahi hain, par `coins + 1` ab bhi purane number se ginta hai.
- **Sikka atka ho tab clicks mana kar diye.** Jod me kuch galat nahi hota, par doosra sikka andar jaata hi nahi.
- **0 se shuru.** Dadi ke gullak me pehle se ₹120 hain. Props ko pehli value banao.

## Poora solution

[[code-tabs]]
