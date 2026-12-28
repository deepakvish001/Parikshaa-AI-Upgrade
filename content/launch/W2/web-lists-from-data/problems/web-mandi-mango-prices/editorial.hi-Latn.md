## Idea

`CRATES` me ek aisi cheez hai jo kho sakti hai: crates ke aane ka order. Isliye usme kuch bhi mat hilao. Har choice ke liye ek **copy** banao, copy ko sort karo aur wahi dikhao.

## Kadam-kadam

**1. Pehle copy, phir sort.** `[...CRATES]` ek naya array hai jisme wahi crates hain:

```js
const copy = [...CRATES];
if (chosen === "low") copy.sort((a, b) => a.price - b.price);
```

`came` ke liye koi niyam nahi lagta, isliye copy jaisi hai waisi rehti hai.

**2. Batao compare kaise karna hai.** `sort` tumhare function ko do crates deta hai. 0 se chhota number `a` ko pehle rakhta hai, 0 se bada `b` ko, aur 0 dono ko jaise the waise rehne deta hai. Isi aakhri niyam se same price wala kaam muft me ho jaata hai.

**3. Naam compare karo.** Text ko ghata nahi sakte. `a.name.localeCompare(b.name)` sahi tarah ka number deta hai.

**4. Dikhao.** `render` select padhta hai aur saare items badal deta hai. Use shuru me aur `change` par bulao.

## Aam galtiyan

- **`CRATES` ko hi sort karna.** `sort` usi array ko badalta hai jis par chalta hai. Ek sort ke baad `As they came` ke paas lautne ke liye kuch nahi bachta.
- **Prices ko text ki tarah compare karna.** Text ek-ek akshar se chalta hai, isliye `₹1050` aur `₹1500`, `₹60` se pehle aa jaate hain. Numbers par seedha `sort()` bhi yahi karta hai.
- **High to low ke liye `reverse()`.** Wo same price walon ko bhi palat deta hai: Himsagar, Dasheri, Kesar. Iski jagah comparison palto: `b.price - a.price`.
- **Jo abhi dikh raha hai use sort karna.** `Name` ke baad `₹450` wale crates Dasheri, Himsagar, Kesar ban kar aate hain. Hamesha `CRATES` se shuru karo.

## Poora solution

[[code-tabs]]
