## Idea

`PackageGroup` aur `Package` ek hi cheez ke do hisse hain. Page unhe aam tags ki tarah likhta hai aur kabhi nahi batata ki wo aapas me kaise baat karte hain. Group context ke zariye bolta hai, aur har package sunta hai, chahe kitna bhi gehra ho.

## Kadam dar kadam

**1. Group wo baant-ta hai jo packages ko chahiye.**

```jsx
<GroupContext value={{ name: id, value, onChange }}>{children}</GroupContext>
```

Wo khud kuch nahi rakhta. `value` aur `onChange` page ke hain aur bas guzarte hain. `name` `useId` se aata hai, jo aisa text banata hai jo page par kahin aur nahi hota.

**2. Package milaan karta hai.**

```jsx
const group = useContext(GroupContext);
const chosen = group.value === value;
```

`useContext` sabse paas ka upar wala group dhoondhta hai. Room trips ki baat kabhi nahi sunta, jabki dono groups wahi `GroupContext` use karte hain.

**3. Keys ka kaam browser ko karne do.** Ek hi `name` wale radios browser ke liye ek group hain. Arrow keys, disabled ko chhodna aur ek Tab stop muft milte hain. Card ke bahar ka `label` uske har hisse ko click ke layak banata hai.

**4. Naam aur hint.** `label` ka poora text naam ban jaata, daam bhi. `aria-labelledby` title ko chunta hai, aur `aria-describedby` hint ko jodta hai, jo naam ke baad padha jaata hai.

**5. Jab page mana kare.** `checked={chosen}` page se aata hai. Page apni value rakhe to React purana radio wapas laga deta hai.

## Aam galtiyan

- **`children` par `cloneElement`.** Trip ka teesra child ek `div` hai. Uske andar ke packages ko kuch nahi milta.
- **Har jagah `name="package"`.** Tab browser poore page par ek hi checked radio rehne deta hai, aur trip ka nishaan chala jaata hai.
- **Group me `useState(value)`.** Wo sirf pehli value leta hai. Start again page ko badalta hai, aur cards waise hi rehte hain.
- **`onClick` wala `div`.** Wo poora lagta hai, jab tak koi Tab na dabaye.

## Poora solution

[[code-tabs]]
