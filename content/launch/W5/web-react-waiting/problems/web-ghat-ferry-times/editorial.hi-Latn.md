## Idea

Server se poochha hua sawaal wapas haath me nahi aata. Tum bas ye tay kar sakte ho ki uske jawab ki ab bhi zaroorat hai ya nahi. Isliye har sawaal ke saath uska apna chhota note rehta hai, "ab bhi chahiye", aur jaise hi kuch naya poochha jaata hai, wo note "nahi" ho jaata hai. Try again koi khaas cheez nahi: wo bas ek aur sawaal hai.

## Kadam dar kadam

**1. Effect ek hi sawaal ka hota hai.**

```tsx
useEffect(() => {
  let wanted = true;
  ferriesFrom(ghat).then(
    (answer) => { if (wanted) setFerries(answer); },
    () => { if (wanted) setFailed(true); },
  );
  return () => { wanted = false; };
}, [ghat, tries]);
```

Har run ka apna `wanted` hota hai. Naya run shuru hone se pehle React purane run ka clean-up chalata hai. Isliye zyada se zyada ek sawaal wanted hota hai, aur wo hamesha sabse naya hota hai.

**2. Dono raaston par pehra do.** Der se aayi failure bhi der se aaya jawab hai. Doosre `if` ke bina board Fort Ghat ki ferries dikhata hai, aur phir Mill Ghat ka purana error unhe mita deta hai.

**3. Try again ek counter se.** Ghat wahi hai, isliye sirf `[ghat]` se effect dobara nahi chalega. `tries` har press par badalta hai. Ek hi function `ask` sab karta hai: ghat set karta hai, ginti badhata hai, aur purana result hata deta hai.

**4. Press ke saath hi saaf karo.** `setFerries(null)` aur `setFailed(false)` naye chunav ke saath ek hi update me jaate hain. Isliye naye naam ke neeche galat times kabhi nahi dikhte, ek pal ke liye bhi nahi.

## Aam galtiyan

- **Sirf achhe jawab par pehra.** Sab theek lagta hai, jab tak koi purana sawaal fail na ho.
- **Try again khud poochhta hai,** effect ke bahar. Us sawaal ka koi clean-up nahi. Use dabao, doosra ghat chuno, aur uska jawab der se aa jaata hai.
- **Dobara poochhte waqt error pada rehta hai.** Log baar-baar dabate hain, kyunki kuch hota hua dikhta nahi.
- **`then` ke andar `ghat` se compare karna.** Function apne hi draw ka `ghat` yaad rakhta hai, isliye comparison hamesha true hota hai.

## Aur shaklein

`AbortController` bhi chalta hai: clean-up me `abort()` bulao, aur failure sambhalte waqt `AbortError` ko chhod do. Ya result ko apne alag component me rakho, `key={ghat + tries}` ke saath: har sawaal ko naya component milta hai, aur der se aaya jawab us component tak jaata hai jo page se ja chuka hai.

## Poora solution

[[code-tabs]]
