## Idea

Frame ko ye jaanne ki zaroorat nahi ki uske andar kya hai. Page jo bhi `<Booth>` aur `</Booth>` ke beech likhta hai, wo part ko ek aur prop ki tarah milta hai, `children`. Kahan rakhna hai ye booth tay karta hai, aur kya rakhna hai ye page.

## Kadam dar kadam

**1. Content lo aur uski jagah par rakho.**

```jsx
export default function Booth({ name, children }) {
```

Box me `{children}` kaafi hai, chahe ek line ho, list ho, field ho ya apni state wala part. Booth ko inke liye koi `if` nahi chahiye.

**2. Ek hi baat yaad rakho: khula ya nahi.** State `Booth` me hai, isliye paancho booths ki apni-apni hai. Wahi value button par jaati hai, `aria-expanded={open}`, aur screen reader wahi bolta hai jo aankh dekhti hai.

**3. Chhupao, nikaalo mat.**

```jsx
<div className="booth-body" hidden={!open}>
```

`hidden` se box dikhta nahi aur Tab usme nahi rukta, par wo page me hi hai. Isliye field ka text aur counter ka number bacha rehta hai.

**4. Khaali case.** `children ?? …` doosra text tab dikhata hai jab `children` hai hi nahi. Ye usi box ke andar hai, isliye ye bhi fold hota hai.

## Aam galtiyan

- **`{open && <div>{children}</div>}`.** Jab tak kisi ne kuch likha nahi, sab sahi lagta hai. Content page se nikalte hi React uski state chhod deta hai, aur field khaali lautta hai. Ye tabhi karo jab sab naye sire se shuru hona chahiye.
- **Content ke liye `text` prop.** Ek line ke liye chalta hai, list par toot jaata hai.
- **`aria-expanded="true"` fixed text ki tarah likhna.** Booth fold ho jaata hai, aur screen reader use ab bhi khula batata hai.
- **Khaali wala text fold hone wale box ke bahar.** Chaar booths fold hote hain, paanchva nahi.

## Poora solution

[[code-tabs]]
