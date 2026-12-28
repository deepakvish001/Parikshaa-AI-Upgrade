## Idea

Kisi ek ko tay karna hai ki kaunsa tab khula hai. Help me ye `Tabs` karta hai, form me page. Agar dono ke paas jawab ho, to dono alag ho sakte hain. Isliye **ek** value nikaalo, `open`, aur screen ki har cheez usi se banne do.

## Kadam dar kadam

**1. Ek line batati hai ki kaun tay karta hai.**

```tsx
const [own, setOwn] = useState(defaultValue);
const open = value === undefined ? own : value;
```

`value` ho to hamari apni state kabhi dikhti nahi. Click aisa tab nahi khol sakta jo page ne nahi chuna.

**2. Click maangta hai.** `ask` hamesha page ko batata hai:

```tsx
flushSync(() => {
  setOwn(key);
  onChange?.(key);
});
```

Phir page nayi `value` set karta hai, ya nahi karta.

**3. Focus jawab ke baad.** Jab tak React jawab draw na kare, hume jawab pata nahi. `flushSync` turant draw karta hai. Uske baad `aria-selected="true"` wala tab focus ki sahi jagah hai, page maane ya na maane. Ye hum sirf `ask` me karte hain, `value` par lage effect me kabhi nahi. Isliye `Next step` ka focus usi par rehta hai.

**4. Apni alag ids.** Help aur form dono me ek key `route` hai. `useId` har `Tabs` ko ids ki apni shuruaat deta hai, isliye panel ko apne hi tab ka naam milta hai.

**5. Chhupao, hatao mat.** Stations ke fields apna text page me hi rakhte hain. Hataya hua panel text bhi le jaata hai. `hidden` wala panel use bacha leta hai.

## Aam galtiyan

- **`useState(value)`.** State sirf pehli value leti hai. `Next step` se `value` badalti hai par kuch nahi hilta, aur mana kiya hua tab phir bhi khul jaata hai.
- **Maange hue tab par focus.** Page mana kare to focus ek band tab par khada hai.
- **`onChange` sirf `value` ke saath.** Help badal jaati hai, par neeche wali line purane hisse ka naam dikhati hai.
- **Sirf key se bani ids.** Phir form ke panel ka naam help ke tab se aata hai.

## Poora solution

[[code-tabs]]
