## Idea

Page par dikhta error do sawaalon ka jawab haan me deta hai. Kya value galat hai? Kya insaan ko likhne ka mauka mila? Pehla jawab value se nikalta hai, isliye har baar nikaal liya jaata hai. Sirf doosra yaad rakhna hai: kaunse fields chhode ja chuke hain.

## Kadam dar kadam

**1. Niyam ek jagah rakho.** Har niyam text leta hai aur error deta hai, ya `""`.

```jsx
phone: (text) => (/^\d{10}$/.test(text) ? "" : "Write 10 digits"),
```

Niyam page ke order me likhe hain. Step 4 ko iski zaroorat hai.

**2. Values aur chhode gaye fields yaad rakho.** Error dono se nikalta hai:

```jsx
const errorOf = (field) => (left[field] ? rules[field](values[field]) : "");
```

Error hataana kisi ka kaam nahi hai. Dasva digit aate hi niyam `""` deta hai.

**3. Har field ko jodo.** `tie(field)` field ko sab kuch deta hai: uski value, dono handlers, `aria-invalid` aur `aria-describedby`. Phir screen reader error ko field ke saath padhta hai.

**4. Form bhejo.** Sab fields ko chhoda hua maano, phir pehla galat dhoondho.

```jsx
const wrong = Object.keys(rules).find((field) => rules[field](values[field]) !== "");
```

Mil jaaye to focus use milta hai. Na mile to result likha jaata hai.

**5. Blur ka dhyan rakho.** Phone me Enter dabane par focus Full name me jaata hai, to Phone bhi chhoot jaata hai. Isliye `onBlur` bhejne ke beech me hi chal padta hai. Use sabse nayi state par kaam karna hai:

```jsx
onBlur: () => setLeft((before) => ({ ...before, [field]: true })),
```

## Aam galtiyan

- **Field ko `onChange` me mark karna.** Pehla digit likhte hi use galat keh diya jaata hai.
- **Error text state me rakhna aur use sirf `onBlur` me set karna.** Number sahi hai, par laal text field chhodne tak wahin rehta hai.
- **Saare galat fields par loop me `focus()`.** Aakhri wala jeet jaata hai.
- **`setLeft({ ...left, [field]: true })`.** Yahan `left` purani list hai. Phone chhodna wo sab mita deta hai jo bhejne ne abhi mark kiya, aur do errors gayab hain.

## Poora solution

[[code-tabs]]
