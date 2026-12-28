## Idea

Insaan chaar cheezein chun sakta hai: pages, copies, colour, binding. Yahi state hai. Sheets, daam aur poora vaakya inse nikalte hain, isliye wo state nahi hain. Component jab bhi chalta hai wo dobara nikaal liye jaate hain, aur state ke har badlav ke baad component phir chalta hai.

## Kadam dar kadam

**1. Jo insaan ne chuna wahi rakho, jaise usne likha.**

```jsx
const start = { pages: "", copies: "1", colour: false, binding: false };
const [order, setOrder] = useState(start);
```

Numbers yahan text hi rehte hain. Khaali field `""` hai, aur form ki ye bhi ek asli haalat hai.

**2. Fields ko state se bharo.** `value` state dikhata hai, `onChange` use badalta hai:

```jsx
<input value={order.pages} onChange={(event) => setOrder({ ...order, pages: event.target.value })} />
```

`...order` baaki teen choices copy karta hai. Checkbox me `value` ki jagah `checked` hota hai.

**3. Baaki sab seedhi lines me nikaalo.**

```jsx
const sheets = pages * copies;
const binding = order.binding && sheets < 50 ? 30 : 0;
const total = sheets * (order.colour ? 10 : 2) + binding;
```

Na koi effect, na doosri state. Ye lines purani ho hi nahi sakti, kyunki inhe chalana kisi ko yaad nahi rakhna padta.

**4. Phir se shuru.** `setOrder(start)` hi poora New order hai. Fields khud peeche aate hain, kyunki unki value state se aati hai.

## Aam galtiyan

- **Daam ki apni alag state.** Phir har handler ko use set karna padta hai, aur ek din koi bhool jaata hai. Hamare galat jawab me New order bhoolta hai: form khaali hai aur purana daam wahin khada hai.
- **Set karte hi state padhna.** Usi handler me uski value purani hi hai, isliye daam ek key peeche chalta hai.
- **`Number("")` 0 hai.** Jaanch na ho to khaali field `0 sheets, ₹0` deta hai.

## Poora solution

[[code-tabs]]
