## Idea

Undo ko wo floors chahiye jo pehle the. Redo ko wo floors chahiye jo tumne wapas liye. Isliye state ke teen hisse hain: `past`, saamne dikhta `floor`, aur `future`. Step kisi floor ko badalta nahi. Wo naya floor banata hai aur purane ko `past` me rakh deta hai.

## Kadam dar kadam

**1. Teeno ke liye ek state,** kyunki wo hamesha saath badalte hain:

```jsx
const start = { past: [], floor: emptyFloor, future: [] };
```

**2. Har naye step ke liye ek function.** Khaali `future` hi wo niyam hai ki naya step redo wali cheezein hata deta hai:

```jsx
setHistory({ past: [...past, floor], floor: next, future: [] });
```

`paint` aur `clear` pehle dekhte hain ki kuch badlega ya nahi. Nahi badlega to wo `step` ko nahi bulaate, aur Redo waisa hi rehta hai.

**3. Undo ek floor khiskata hai.** `past` ka aakhri wapas aata hai, aur abhi wala floor `future` ka pehla ban jaata hai:

```jsx
setHistory({ past: past.slice(0, -1), floor: past.at(-1), future: [floor, ...future] });
```

Redo yahi hai, ulti disha me. `past` ya `future` khaali ho to uska button disabled hai. Ye nikaala jaata hai, rakha nahi jaata.

**4. Tab ke liye ek dot.** `stop` us dot ka number hai. Uska `tabIndex` 0 hai, baaki sab ka -1. -1 wale dot par Tab nahi jaata, par `focus()` us par bhi chalta hai. Arrow keys isi ka use karti hain.

**5. Focus bachao.** Disabled button koi key nahi le sakta. Jab Undo aakhri step wapas leta hai tab `past.length` 1 hota hai, aur hum focus ko `stop` wale dot par bhej dete hain.

## Aam galtiyan

- **`floor[dot] = colour`.** Tab `past` me baar baar wahi array hota hai. Undo enabled ho jaata hai, par kuch badalta nahi.
- **`future` ko khaali na karna.** Undo aur ek naye dot ke baad Redo aisa floor laata hai jisme wo dot hai hi nahi.
- **Har click ek step.** Laal dot par phir laal click karo, aur agla Undo kuch karta hua nahi lagta.
- **Focus bhool jaana.** Koi keyboard se Undo par Enter dabata hai, button grey ho jaata hai, aur arrow keys kaam karna band kar deti hain.

## Poora solution

[[code-tabs]]
