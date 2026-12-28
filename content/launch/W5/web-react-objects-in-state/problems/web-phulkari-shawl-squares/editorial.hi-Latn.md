## Idea

Undo ko wo patterns chahiye jo pehle the. Redo ko wo patterns chahiye jo tumne wapas liye. Isliye state ke teen hisse hain: `past`, saamne dikhta `cloth`, aur `future`. Step kisi pattern ko badalta nahi. Wo naya pattern banata hai aur purane ko `past` me rakh deta hai.

## Kadam dar kadam

**1. Teeno ke liye ek state,** kyunki wo hamesha saath badalte hain:

```jsx
const start = { past: [], cloth: emptyCloth, future: [] };
```

**2. Har naye step ke liye ek function.** Khaali `future` hi wo niyam hai ki naya step redo wali cheezein hata deta hai:

```jsx
setHistory({ past: [...past, cloth], cloth: next, future: [] });
```

`stitch` aur `clear` pehle dekhte hain ki kuch badlega ya nahi. Nahi badlega to wo `step` ko nahi bulaate, aur Redo waisa hi rehta hai.

**3. Undo ek pattern khiskata hai.** `past` ka aakhri wapas aata hai, aur abhi wala pattern `future` ka pehla ban jaata hai:

```jsx
setHistory({ past: past.slice(0, -1), cloth: past.at(-1), future: [cloth, ...future] });
```

Redo yahi hai, ulti disha me. `past` ya `future` khaali ho to uska button disabled hai. Ye nikaala jaata hai, rakha nahi jaata.

**4. Tab ke liye ek square.** `stop` us square ka number hai. Uska `tabIndex` 0 hai, baaki sab ka -1. -1 wale square par Tab nahi jaata, par `focus()` us par bhi chalta hai. Arrow keys isi ka use karti hain.

**5. Focus bachao.** Disabled button koi key nahi le sakta. Jab Undo aakhri step wapas leta hai tab `past.length` 1 hota hai, aur hum focus ko `stop` wale square par bhej dete hain.

## Aam galtiyan

- **`cloth[square] = colour`.** Tab `past` me baar baar wahi array hota hai. Undo enabled ho jaata hai, par kuch badalta nahi.
- **`future` ko khaali na karna.** Undo aur ek naye square ke baad Redo aisa pattern laata hai jisme wo square hai hi nahi.
- **Har click ek step.** Laal square par phir laal click karo, aur agla Undo kuch karta hua nahi lagta.
- **Focus bhool jaana.** Koi keyboard se Undo par Enter dabata hai, button grey ho jaata hai, aur arrow keys kaam karna band kar deti hain.

## Poora solution

[[code-tabs]]
