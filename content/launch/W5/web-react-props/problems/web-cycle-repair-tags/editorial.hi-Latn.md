## Idea

Jo prop parent chhod deta hai wo `undefined` bankar pahunchta hai, aur React uske liye kuch nahi banata. Isiliye Thomas ke tag par ek khaali line aur akela ₹ tha. Default us khaali jagah ko bharta hai, aur JavaScript me uski ek jagah hai: function ke brackets.

## Kadam dar kadam

**1. Props ko alag karo.** Function ko ab bhi ek hi object milta hai. Brackets ke andar ke braces usme se teen naam nikaal lete hain:

```jsx
export default function RepairTag({ owner, work, charge }) {
```

Ab JSX me `{owner}` kaafi hai, `props.` ke bina. Aur pehli line hi har padhne wale ko bata deti hai ki ye component kya leta hai.

**2. Unme se do ko default do.**

```jsx
export default function RepairTag({ owner, work = "General service", charge = 80 }) {
```

Default sirf tab lagta hai jab value `undefined` ho, yaani jab prop hai hi nahi. Bittu `charge={40}` likhe to 40 rehta hai. Wo `charge={0}` likhe to 0 rehta hai.

`owner` ko default nahi milta, kyunki har cycle ka koi owner hai.

Tum JSX me `props.charge ?? 80` bhi likh sakte ho. `??` sirf `undefined` aur `null` par kaam karta hai, aur 0 ko jaane deta hai.

## Aam galtiyan

- **`charge || 80`.** Today me sab sahi lagta hai. Phir Tomorrow aata hai, aur Sunita ko free repair ke ₹80 dene padte hain. `||` har us value ki jagah le leta hai jo false gini jaati hai, aur 0 waisi hi hai.
- **Brackets me braces nahi.** `RepairTag(owner, work, charge)` teen arguments maangta hai, par React ek object deta hai. Object `owner` me chala jaata hai, React object ko bana nahi sakta, aur page khaali reh jaata hai.
- **Sirf charge ka default.** Devika ka charge hai aur kaam nahi hai. Har prop ko alag se dekho.
- **Default me `charge = 0`.** Phir bhoola hua charge free repair jaisa lagta hai, aur Bittu har baar ₹80 khota hai.

## Poora solution

[[code-tabs]]
