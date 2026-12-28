## Idea

Jo part context padhta hai, wo tab phir se draw hota hai jab context ki **value** badalti hai, aur React value ko `Object.is` se compare karta hai. `memo` ise nahi rokta. Isliye do sawaal poocho: kis badlaav ki khabar kise chahiye, aur kya value sach me nayi hai?

## Step by step

**1. Do contexts.** Board aur total lots padhte hain. Controls sirf bhejte hain. Dono ek value me hon, to har bid controls ke liye bhi nayi value hai. Isliye lots ek context me jaate hain aur calls doosre me.

**2. Calls jo wahi rehti hain.** Calls ko abhi ke lots ki zaroorat nahi honi chahiye, warna har bid ke baad unhe naya banana padega. `useReducer` ka `send` hamesha wahi function hai, aur reducer ko sabse naye lots khud milte hain:

```tsx
const calls = useMemo<Calls>(() => ({
  bid: (lotId, buyer, rupees) => send({ type: "bid", lotId, buyer, rupees }),
  close: (lotId) => send({ type: "close", lotId }),
}), []);
```

**3. Lots ko waise hi do.** `value={lots}` state wali list hi hai. Bell bajti hai to provider phir draw hota hai, par list wahi hai, isliye use padhne wala koi draw nahi hota. `value={{ lots }}` har baar naya object hota.

**4. Kuch nahi badla, to wahi list.** Jo bid nahi gini jaati, uske liye reducer `lots` hi wapas deta hai:

```tsx
if (!lot || !counts(lot, action)) return lots;
```

`lots.map(…)` hamesha nayi list banata hai, chahe andar ka har lot purana ho. Board waisa hi dikhta, phir bhi draw hota.

## Ek aur sahi tareeka

`useState` ke saath `useCallback(…, [])` bhi chalta hai, agar functions `setLots((old) => …)` use karein. `old` wala form hi use safe banata hai.

## Aam galtiyan

- **`useMemo` me ek hi value.** Bell tab shaant hai, par har bid controls ko draw karti hai.
- **`lots` use karne wale functions par `useMemo(…, [])`.** Unhe subah ke lots yaad rehte hain. Prawns ki bid pomfret wali bid mita deti hai.
- **`memo` ko ilaaj samajhna.** Wo props compare karta hai. Context uske paas se nikal jaata hai.

## Poora solution

[[code-tabs]]
