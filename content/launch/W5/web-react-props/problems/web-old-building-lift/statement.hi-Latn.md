Rose Mansion me ek purani jaali wali lift hai aur har floor par ek call button. Par sab par `Floor ?` likha hai, aur dabane par kuch nahi hota. **`call-button.jsx` me component `CallButton` ko poora karo.** Ghar, `old-building.jsx`, diya hua hai. Wo har button ko teen props deta hai:

```jsx
<CallButton floor={3} isHere={at === 3} onCall={sendLift} />
```

- `floor`: floor ka number
- `isHere`: true jab lift isi floor par khadi ho, warna false
- `onCall`: ek function. Use floor ke number ke saath call karo, jaise `onCall(3)`, aur ghar lift ko wahan bhej deta hai.

Button dabne par kuch chalana ho to button ko `onClick` do, jisme braces me ek function ho, jaise `onClick={() => alert("Hello")}`. React is function ko rakh leta hai aur har baar dabne par chalata hai, usse pehle nahi.

Har call button class `call` wala asli `<button>` hai, isliye wo keyboard se bhi chalta hai:

- uska text `Floor` aur number hai, jaise `Floor 3`
- uske attribute `aria-pressed` ko `isHere` milta hai. Isse us floor ka button jalta hai jahan lift hai.
- dabane par lift us floor par jaati hai, aur upar ka sign `#where` yahi batata hai

**Example.** Shuru me sign par `The lift is at floor 2` hai. `Floor 4` dabao: sign par `The lift is at floor 4` aata hai, aur sirf wahi button jalta hai.
