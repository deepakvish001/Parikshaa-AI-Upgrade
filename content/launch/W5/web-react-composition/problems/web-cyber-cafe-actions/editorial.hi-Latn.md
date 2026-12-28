## Idea

`Action` browser ke apne link aur button me ek look aur do safe choices jodta hai. Baaki sab uske paar aise jaana chahiye jaise wo beech me hai hi nahi. Isliye wo sirf uska naam leta hai jise badalta hai, aur baaki waisa hi aage deta hai.

## Kadam dar kadam

**1. Ek prop nikaalo, baaki ek saath rakho.**

```jsx
export default function Action({ className = "", ...given }) {
```

Ab `given` me `href`, `onClick`, `disabled`, `aria-expanded`, `children` ke shabd, aur wo sab hai jo page agle saal sochega.

**2. Classes jodo.** Hamari class rakho aur page wali jodo.

```jsx
const classes = `action ${className}`.trim();
```

Default `""` isliye hai kyunki template me `undefined` sach me `undefined` shabd ban jaata hai.

**3. Tag `href` chunta hai.** `a` kahin le jaata hai, `button` kuch karta hai. Save the bill baari-baari dono hai: bill banne tak disabled button, phir link.

**4. Order ka use karo.** Prop do baar aaye to baad wala jeetta hai.

```jsx
<button type="button" {...given} className={classes} />
```

`type` `given` se pehle hai, isliye page `submit` keh sakta hai. `className` uske baad hai, isliye judi hui classes rehti hain.

**5. `ref` ke liye alag line nahi chahiye.** React 19 me ye aam prop hai. Wo `given` me hai aur asli `button` par lagta hai. Page ka `seatAction.current.focus()` isi tarah us tak pahunchta hai.

## Aam galtiyan

- **`className="action" {...props}`.** Page ki class tumhari class ki jagah le leti hai, aur laal button ab action nahi raha.
- **`type` nahi diya.** Form me saade `button` ka matlab submit hai, isliye One more prints bhej deta hai.
- **Jaane-pehchane props ki list.** Tab tak chalti hai jab tak kisi ko `target` ya `aria-describedby` na chahiye ho.
- **`ref` kisi wrapper par.** `span` focus nahi le sakta. No, go on ke baad focus kho jaata hai, aur keyboard wala phir upar se shuru karta hai.

## Poora solution

[[code-tabs]]
