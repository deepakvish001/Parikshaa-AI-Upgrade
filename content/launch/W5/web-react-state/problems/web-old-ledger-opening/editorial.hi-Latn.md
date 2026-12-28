## Idea

Component har key par phir chalta hai, kyunki type kiya hua text state hai. Uski saari lines bhi phir chalti hain. Isliye body me rakha dheema kaam baar-baar hota hai. `useState` value ki jagah ek function bhi le sakta hai. React us function ko ek hi baar call karta hai, jab component shuru hota hai, aur jawab rakh leta hai.

## Kadam dar kadam

**1. Function do, uska jawab nahi.**

```jsx
const [opening] = useState(() => readLedger(book));
```

Arrow kehta hai: jab zaroorat ho tab call karna. React ko iski zaroorat sirf pehli value ke liye hai. Yahan hum set function nahi lete, kyunki purana balance kabhi nahi badalta.

**2. Jo badalta hai use alag rakho.**

```jsx
const [added, setAdded] = useState(0);
```

Balance `opening + added` hai. Wo do states se nikalta hai, isliye use apni state nahi chahiye.

**3. Ab Rub out ek chhota sa kadam hai.**

```jsx
<button type="button" onClick={() => setAdded(0)}>Rub out</button>
```

Purana balance abhi bhi `opening` me hai. Kisi ko cupboard tak nahi jaana padta.

## Aam galtiyan

- **`useState(readLedger(book))`.** Balance sahi dikhta hai, kyunki React sirf pehli value rakhta hai. Par call body me hai, isliye har key par hoti hai aur uska jawab phenk diya jaata hai.
- **Poore balance ke liye ek hi state.** Pehle Add ke baad purana balance kho jaata hai. Phir Rub out ko book dobara padhni padti hai.
- **0 ko "abhi padha nahi" ka nishaan maanna.** `if (opening === 0)` se tea stall ki book baar-baar padhi jaati hai, kyunki uska purana balance sach me 0 hai. React ise error dekar rokta hai aur desk gayab ho jaati hai.

## Poora solution

[[code-tabs]]
