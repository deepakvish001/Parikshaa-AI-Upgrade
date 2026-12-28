## Idea

State hamesha upar rakhna behtar nahi hota. Form khula hai ya nahi, kya aadha likha hai, kya save hua: **ye sirf usi ek row ko chahiye**. Isliye ye row me hi reh sakta hai. Tab paanch rows ke paas sab kuch paanch baar hai, aur kisi ko batana nahi padta ki kaunsa kiska hai.

Jo page ko chahiye wo upar rehta hai: kaunse slots hain, aur rows ka order.

## Kadam dar kadam

**1. Teeno state neeche le jao.** `open`, `draft` aur `note` `SlotRow` me jaate hain. Row ko phir do props chahiye: uski jagah ki jaankari, aur Take out ka function.

**2. Har row ko uski apni key do.**

```jsx
{rows.map((place) => (
  <SlotRow key={place.slot} place={place} onTakeOut={() => takeOut(place.slot)} />
))}
```

React row ki state uski key ke naam par rakhta hai. Starter me key list ki jagah thi, aur usse nuksaan nahi tha, kyunki rows kuch yaad nahi rakhti thi. Ab rakhti hain. Jagah key ho to state jagah 1 par reh jaati hai aur slot 12 jagah 5 par chala jaata hai.

**3. Draw karte waqt copy ko sort karo.**

```jsx
const rows = order === "register" ? places
  : [...places].sort((a, b) => a[order] - b[order]);
```

`sort` usi list ko badal deta hai jis par chalaya jaaye. Copy ke saath `places` me register ka order bacha rehta hai, aur **Register** ke paas lautne ki jagah hoti hai.

## Aam galtiyan

- **`key={index}`.** Theek lagta hai jab tak upar ki koi row na jaaye. Phir shabd agle slot ke form me khade milte hain.
- **Page me ek `openSlot`.** Sabke liye ek `open` se behtar, par ek hi form khul sakta hai, aur draft ab bhi saajha hai.
- **`places.sort(…)`.** Pehla order hamesha ke liye kho jaata hai.
- **Draft form ke andar.** Form band hote hi hat jaata hai, aur uski state bhi. Row rehti hai, isliye draft row ka hai.

## Ek aur sahi tareeka

Agar page ko saare drafts pata hone chahiye, jaise "Save all" button ke liye, to unhe upar ek object me slot number se rakho. Code zyada hai, aur yahan kisi ko zaroorat nahi.

## Poora solution

[[code-tabs]]
