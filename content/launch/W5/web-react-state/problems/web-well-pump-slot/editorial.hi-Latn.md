## Idea

State utna hi jeeti hai jitna wo component jisme wo hai. Component page se gaya to uski state bhi gayi. Isliye har field ke liye sawaal ye hai: kaunsa component utni der rehta hai jitni der ye value jeeni chahiye?

Aur React component ki states ko sirf unke order se pehchaanta hai. Har render ko wahi hooks usi order me chalane hote hain.

## Kadam dar kadam

**1. Saare hooks pehle `return` se pehle.**

```jsx
const [name, setName] = useState("");
const [hours, setHours] = useState(1);
const [crop, setCrop] = useState("");
const [showDetails, setShowDetails] = useState(false);

if (!isOpen) {
  return <p className="closed">The pump is closed</p>;
}
```

Starter me band pump koi hook nahi chalata tha aur khula pump teen chalata tha. React wahin error dekar ruk jaata hai. Ab `PumpSlot` hamesha chaar chalata hai, aur pump band hone par bhi page par rehta hai, isliye ye values bhi rehti hain.

**2. Crop upar jaata hai.** `FieldDetails` ko wo prop me milta hai, badalne wale function ke saath:

```jsx
{showDetails && <FieldDetails crop={crop} onCrop={setCrop} />}
```

**3. Reading neeche rehti hai.** Uska `useState` `FieldDetails` me hai. Hissa band karo ya pump band karo, wo component chala jaata hai, aur reading uske saath. Kisi ko use khaali nahi karna padta.

## Aam galtiyan

- **Ek form component jo sab kuch rakhta hai.** Error chala gaya, par form pump ke saath chala jaata hai aur naam bhool jaata hai.
- **`hidden` se chhupana.** Hissa ab bhi wahin hai, aur purani reading bhi.
- **Button me reading khaali karna.** Pump band karna us button se nahi hota, isliye purani reading wapas aa jaati hai.
- **`FieldDetails` ko `PumpSlot` ke andar banana.** Har render naya component banata hai. Ek key ke baad field naya hai, aur focus chala jaata hai.

## Poora solution

[[code-tabs]]
