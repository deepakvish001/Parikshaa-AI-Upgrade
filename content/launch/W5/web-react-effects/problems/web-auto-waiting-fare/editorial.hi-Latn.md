## Idea

Ghadi React ke bahar hai. Koi click nahi karta, phir bhi page ko badalna hai. Isliye wait shuru hone par kuch shuru karna hai, aur khatam hone par use band karna hai. Yahi effect ka kaam hai: wo interval shuru karta hai aur ek function lautata hai jo use rokta hai.

Mushkil baat ye hai ki interval kya yaad rakhta hai. Jo function tum use dete ho wo component ke ek draw me banta hai, aur zindagi bhar usi draw ki values rakhta hai.

## Kadam dar kadam

**1. Shuru karo aur band karo.**

```jsx
useEffect(() => {
  if (!waiting) return;
  const timer = setInterval(…, MINUTE);
  return () => clearInterval(timer);
}, [waiting, rate]);
```

React ye clean-up effect ke dobara chalne se pehle bulata hai, aur tab bhi jab component hat jaata hai. Isliye ek se zyada interval kabhi nahi hota.

**2. Sabse naye bill me jodo.** Interval ko `bill` nahi padhna chahiye, kyunki use purana wala dikhega. Setter function bhi le sakta hai, aur React use abhi ki state deta hai:

```jsx
setBill((old) => ({ minutes: old.minutes + 1, charge: old.charge + rate }));
```

**3. Batao ki wo kis par depend karta hai.** Effect `waiting` aur `rate` padhta hai, isliye dono list me hain. Night rate par tick purana interval band karta hai aur ek naya shuru karta hai jise naya rate pata hai. Isse minute bhi naye sire se shuru hota hai. Yahan ghadi poore minutes chalti hai, isliye kuch khota nahi. Asli ghadi par tum pichhle poore minute ka time bhi rakhoge.

**4. New ride ko effect nahi chahiye.** Wo ek click hai, isliye handler me hi aata hai: wait roko aur bill khaali karo.

## Aam galtiyan

- **`setBill({ minutes: bill.minutes + 1, … })`.** Interval ko pehla bill yaad hai. Har minute wo phir 0 + 1 nikaalta hai, aur page `₹2` par ruka rehta hai.
- **Clean-up nahi.** Stop waiting button badal deta hai, par purana interval zinda hai aur charge badhta rehta hai. Agli baar start karne par do interval jodte hain, dugni speed se.
- **`rate` list me nahi.** Interval din ka rate hi rakhta hai, aur wait ke beech ka tick kuch nahi karta.
- **New ride sirf numbers badalta hai.** Auto ab bhi wait kar raha hai, isliye khaali meter jaldi hi `₹2` dikhata hai.

## Poora solution

[[code-tabs]]
