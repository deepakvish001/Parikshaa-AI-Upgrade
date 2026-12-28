## Idea

City gehraai me hai: student, guardian, address, city. `{ ...draft }` bahar ka naya object banata hai, par andar ki cheezein copy nahi hoti. Naye draft ka guardian ab bhi wahi object hai jo saved record ke paas hai. Isliye badalne wali field tak ke raaste ka har object copy karo. Baaki sab saajha reh sakta hai, kyunki usme koi likhta nahi.

## Kadam dar kadam

**1. State me do record.**

```jsx
const [saved, setSaved] = useState(student);
const [draft, setDraft] = useState(student);
```

Dono ek hi object se shuru hote hain. Ye tab tak safe hai jab tak har badlav naye objects banata hai.

**2. Har level ke liye ek chhota function.**

```jsx
const change = (part) => setDraft({ ...draft, ...part });
const changeGuardian = (part) => change({ guardian: { ...draft.guardian, ...part } });
const changeAddress = (part) => changeGuardian({ address: { ...draft.guardian.address, ...part } });
```

Aakhri wale ko andar se padho. Wo naya address banata hai jisme ek hissa badla hai. `changeGuardian` use naye guardian me rakhta hai, aur `change` us guardian ko naye draft me. Ek city ke liye ye teen copies hain.

**3. Har field apne level ka function leta hai.** Room `change` leta hai, phone `changeGuardian`, city `changeAddress`.

**4. Save aur Put back bas record thama dete hain.** `setSaved(draft)` aur `setDraft(saved)` kaafi hain, bina copy ke. Uske baad dono naam phir ek hi object hain, jaise shuru me the. Agli key naya draft banati hai aur saved wale ko nahi chhuti.

## Aam galtiyan

- **Sirf bahar ki copy.** `next = { ...draft }` ke baad `next.guardian.address` me likho to draft sahi dikhta hai. Par paas wala card har key ke saath badalta hai.
- **Sirf shuru me gehri copy.** Pehle Save tak kaam chalta hai. Uske baad dono ek hi object hain, aur likhne se card badalta hai.
- **Baaki fields `student` se lena.** Tab naya PIN code purana city wapas le aata hai.
- **Put back me `student`.** Wo pehla record hai, aakhri saved wala nahi.

## Poora solution

[[code-tabs]]
