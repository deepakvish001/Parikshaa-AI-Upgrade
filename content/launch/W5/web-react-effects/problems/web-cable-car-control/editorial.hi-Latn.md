## Idea

Is component me do kaam hain. **Line par rehna** kai minute chalta hai aur tower aur shift par tika hai. **Call lena** ek pal ka kaam hai aur use usi pal ka naam aur tick chahiye. Effect ki list me kuch bhi badle to effect phir se shuru hota hai. Isliye wahan wahi rahe jis par pehla kaam tika hai.

## Kadam dar kadam

**1. Jodo aur phone rakho.** `connect` phone rakhne wala function lautata hai, aur effect apna clean-up lauta sakta hai. Dono ek doosre me baith jaate hain:

```tsx
useEffect(() => {
  if (!onShift) return;
  return connect(tower, (words) => onCall(tower, words));
}, [tower, onShift]);
```

Tower badalne par React pehle purana clean-up chalata hai, phir nayi line jodta hai.

**2. Call lo.** `useEffectEvent` aisa function banata hai jise effect bula sakta hai aur jo hamesha pichhle draw ki values dekhta hai:

```tsx
const onCall = useEffectEvent((tower: number, words: string) => {
  setLog((lines) => [...lines, { id: lines.length, text: `Tower ${tower}: ${words}. Taken by ${operator}` }]);
  if (sound) beep();
});
```

Ye dependency list me nahi jaata, kyunki ye dobara connect karne ki wajah nahi hai. Ise sirf effects se bulao, ya us cheez se jo effect ne shuru ki ho.

**3. Poora text rakho, tukde nahi.** Call aate hi operator ka naam line me likh diya jaata hai. Uske baad line itihaas hai.

Ek ref, jisme effect har draw ke baad naya naam aur tick bhar de, wahi kaam karta hai. Is hook se pehle aise hi kiya jaata tha.

## Aam galtiyan

- **Naam aur tick list me.** Baatein sahi likhi jaati hain, par paanch letter ke naam ke baad mast kehta hai `joined 6 times`. Asli radio par aise kisi khaali pal me aayi call kho jaati hai.
- **Naam aur tick list se bahar, aur seedhe padhe gaye.** Callback jodne ke pal ki values pakde rehta hai. Duty par Bilal hai, aur log me Asha likha hai.
- **Clean-up nahi.** Purana tower khula rehta hai aur log me likhta jaata hai. Jaakar wapas aane par har call do baar likhi hoti hai.
- **Naam draw karte waqt jodna.** Saari purani lines achanak naye operator ki ho jaati hain.

## Poora solution

[[code-tabs]]
