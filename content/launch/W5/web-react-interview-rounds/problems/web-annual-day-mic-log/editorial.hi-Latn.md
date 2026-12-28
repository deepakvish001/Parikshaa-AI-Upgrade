## Idea

Page badalne ke baad React tumhare effects do rounds me chalata hai. **Layout effects** pehle, browser ke paint karne se pehle. **Baaki effects** unke baad. Log me dono rounds ki lines mili hui hain, isliye har line ko sahi round, sahi component aur sahi list chahiye.

## Kadam dar kadam

**1. Opening ko padho.** Curtain stage ka hai, aur stage bahar wala hissa hai. Ek hi round me child apne parent se pehle chalta hai. Phir bhi `Curtain opens`, `Asha takes the mic` se pehle hai, to dono alag rounds me hone chahiye: mark aur curtain pehle me, mic aur volume doosre me.

**2. Lines ki jodi ek effect hai.** Jo kisi line ko palatta hai wo usi effect ki cleanup me jaata hai jisne line likhi thi:

```tsx
useLayoutEffect(() => {
  say(`${name} stands on the mark`);
  return () => say(`${name} leaves the mark`);
}, [name]);
```

Cleanup ko ab bhi purana naam pata hai. Naam badalne par har round pehle apni cleanups karta hai, phir apne effects. Isi se badlav ki chaar lines banti hain.

**3. Line kis par depend karti hai, wo likho.** Mark aur mic `name` par, volume ki line `volume` par, curtain kisi par nahi. Hall Asha ko naye object me bhej sakta hai, isliye `[singer]` galat hoga.

**4. Band hona.** Jab poora hissa hatta hai, parent ki cleanup child se pehle aati hai. Isliye curtain pehle band hota hai, tumhare kuch kiye bina.

## Aam galtiyan

- **Sab ke liye `useEffect`.** Tab child ka mic parent ke curtain se pehle aa jaata hai.
- **Singer ke liye khaali list.** Bikram page par hai, par log ko uska pata hi nahi chalta.
- **`key={name}` wale hisse ke andar volume.** Hissa naye sire se shuru hota hai, aur volume dobara likha jaata hai.
- **List me `[singer]`.** Asha mic khud ko hi de deti hai.
- **Drawing ke dauraan `say`.** Clap bhi stage ko draw karta hai, aur React kabhi draw karke result dikhata hi nahi.

## Interview me

Paanch minute kaagaz par ek chhoti table banane me lagao: line, component, round, list. Phir code chhota hai. Pehle opening karo, phir badlav, aur band hona aakhir me, kyunki wo zyadatar apne aap ho jaata hai. Interviewer sunna chahta hai ki curtain pehle kyun hai, sirf ye nahi ki chal gaya.

## Poora solution

[[code-tabs]]
