Seed loan ke form ka har input ek `Field` hai. Abhi wo sirf apna label jaanta hai, isliye likha hua kuch bhi page tak nahi pahunchta. **`field.tsx` me `Field` aur uske props ka type likho.** Baaki files fixed hain. Classes waise hi rakho.

**Uske apne props**

- `label` hamesha diya jaata hai.
- `unit` input ke paas wala nishaan hai, `unitName` screen reader ke liye uske shabd. Dono saath aate hain ya bilkul nahi.

**Unit.** Nishaan ek `span` me hai jis par class `unit` aur `aria-hidden="true"` hai, input ke paas aur `label` ke bahar. Input ka accessible name hai `label`, ek space aur `unitName`: `Land in acres`. Class `quiet` shabdon ko sirf aankh se chhupati hai.

**Baaki sab `input` par jaata hai**: jo kuch `<input>` leta hai, events aur `ref` bhi.

- `id`: caller wali use hoti hai, aur label usi ka hota hai. Na ho to field apni khud banata hai.
- `className`: `input` ke saath jud jaati hai, jaise `input number`.

**Types bhi gine jaate hain.** `uses.tsx` me kuch uses hain jo sahi hone chahiye aur kuch jo mana hone chahiye; dono gine jaate hain. Type error ke saath Submit pass nahi hota. Mana hain: `any`, `@ts-ignore`, `as unknown`, `as never`.

**Example.** `2` acres aur `50000` ka loan: `The loan can be up to ₹40,000.`, aur page focus ko loan ke field me rakhta hai.
