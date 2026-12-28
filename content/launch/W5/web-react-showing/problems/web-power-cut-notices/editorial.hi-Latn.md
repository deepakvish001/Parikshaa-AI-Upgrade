## Idea

Label, nishaan aur class, teeno ek hi cheez par tike hain: kind. Ye ek table hai, aur JavaScript me chhoti table ek object hoti hai. Component ek row dhoondhta hai aur use banata hai. Phir naya kind matlab table me ek nayi line, aur JSX waisa hi rehta hai.

## Kadam dar kadam

**1. Table ko component ke bahar likho.** Wo kabhi nahi badalti, isliye use props nahi chahiye:

```jsx
const looks = {
  cut: { label: "Power cut", icon: "✕", name: "cut" },
  repair: { label: "Repair work", icon: "…", name: "repair" },
  back: { label: "Power is back", icon: "✓", name: "back" },
};
const plain = { label: "Notice", icon: "i", name: "plain" };
```

**2. Row dhoondho.** Square brackets wo key padhte hain jiska naam `kind` me hai:

```jsx
const look = looks[kind] ?? plain;
```

`"camp"` ki koi row nahi hai, isliye `looks[kind]` `undefined` hai, aur `??` uski jagah `plain` rakh deta hai. Yahan se aage `look` hamesha ek poori row hai.

**3. Class ko jodo.**

```jsx
<article className={`notice ${look.name}${urgent ? " urgent" : ""}`}>
```

`urgent` wala hissa hamesha ek text deta hai: aage space ke saath wo shabd, ya khaali text.

## Aam galtiyan

- **Class me `${urgent && "urgent"}`.** Do tags ke beech React `false` ke liye kuch nahi banata. Text ke andar React hai hi nahi: JavaScript wo shabd likh deta hai, aur classes `notice repair false` ho jaati hain.
- **`urgent ? "urgent" : look.name`.** Urgent notice apne kind ka roop kho deta hai. Dono classes do alag sawaalon ka jawab hain, isliye dono chahiye.
- **Anjaan kind ke liye koi row nahi.** `looks["camp"]` `undefined` hai, aur `undefined.label` error hai. Ek ajeeb notice poora board hata deta hai.
- **Short cut me `notice ${kind}`.** Teen kinds ke liye sahi hai. Chauthe ko class `camp` milti hai, jiske rang hain hi nahi, aur `plain` nahi milti.

## Poora solution

[[code-tabs]]
