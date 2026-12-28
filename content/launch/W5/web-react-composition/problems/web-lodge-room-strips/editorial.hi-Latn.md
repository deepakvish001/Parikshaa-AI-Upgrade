## Idea

`children` bharne ki ek jagah hai. Jab part me zyada jagah hon, to har ek ko ek prop do. Prop me shabd, number, drawing ya poora button aa sakta hai, isliye strip kabhi nahi puchti ki kya mila. Wo ek hi sawaal puchti hai: kuch mila ya nahi?

## Kadam dar kadam

**1. Teen jagah, apne order me.**

```jsx
export default function Strip({ start, end, children }) {
```

Page `start={<BedIcon />}` aur `end={hall.beds}` likhta hai, aur text tags ke beech jaata hai. Screen par wahi order hai jo tumhare `li` me hai.

**2. Box jagah ka hissa hai.** Peela square aur dotted line `strip-start` aur `strip-end` banate hain. Isliye jab rakhne ko kuch nahi, to poora element hi chhod do. Uska gap bhi chala jaata hai, kyunki `gap` sirf unhe ginta hai jo wahan hain.

**3. Theek batao ki kuch nahi ka matlab kya hai.**

```jsx
const isFilled = (content) => content !== undefined && content !== null && content !== false;
```

Jo prop diya hi nahi gaya wo `undefined` hai. Jo price pata nahi wo `null` hai. Prices band hon to `prices && room.price` `false` deta hai. React in teeno ke liye kuch draw nahi karta. `0` inme nahi hai: use React draw karta hai.

**4. Button ke liye kuch nahi karna.** Uska `onClick` page ne banaya hai aur wo element ke saath hi aata hai.

## Aam galtiyan

- **`{end && <div>…</div>}`.** `0` par `&&` left side par ruk jaata hai aur `0` lauta deta hai. React bina box ka akela number draw karta hai.
- **Har strip me box.** Tab Room 8 ke aakhir me dotted line hoti hai aur uske baad kuch nahi.
- **Sirf `end !== undefined`.** Prices on hon to sahi lagta hai, par `false` khaali box chhod deta hai.

## Poora solution

[[code-tabs]]
