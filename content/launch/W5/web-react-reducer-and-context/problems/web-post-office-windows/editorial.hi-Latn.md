## Idea

Context ka default hamesha hota hai: wo value jo hisse ko tab milti hai jab upar koi provider nahi. Sawaal ye hai ki kya koi imaandaar default hai.

- **Unit: haan.** Koi kuch na kahe to kilogram theek hai. Isliye `createContext<UnitName>("kg")`, aur hook bas padhta hai.
- **Window: nahi.** Passage me khada board kaunsa number dikhaye? Har jawab banaya hua hoga. Isliye default `null` hai, yaani "yahan kuch nahi".

## Kadam dar kadam

**1. State provider rakhta hai.** `PostWindow` apne tokens `useState` me rakhta hai. Page par do windows matlab do components aur do states, aur har hissa apne upar ki **sabse paas wali** window padhta hai.

**2. Hook ek hi baar sawaal poochta hai.**

```tsx
const found = useContext(WindowContext);
if (found === null) throw new Error("This part needs a PostWindow around it.");
return found;
```

`throw` ke baad TypeScript jaanta hai ki `found` ek `WindowData` hai. Kisi hisse ko khud `null` test nahi karna padta.

**3. Message madad karta hai.** Is test ke bina hissa `Cannot read properties of null` ke saath girta. Usse kisi ko pata nahi chalta ki karna kya hai. Hamara message us component ka naam leta hai jo nahi hai.

**Error boundary**, yahan `FaultLine`, error ko pakadta hai aur hisse ki jagah dikhata hai. Baaki page bacha rehta hai.

## Aam galtiyan

- **Default me banayi hui window.** Kuch toot-ta nahi, aur page chupchaap galat data dikhata hai. Aisi galti der se milti hai.
- **`if (!found?.number)`.** Window 0 maujood hai, par `0` false gina jaata hai. Us cheez ko hi `null` se compare karo.
- **`useUnit` me bhi throw karna.** Tab har page ko `Unit` chahiye hoga, jabki zyadatar ko kilogram hi chahiye.

## Poora solution

[[code-tabs]]
