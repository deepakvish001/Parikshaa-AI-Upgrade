Class 7B ne mele ke stall ke liye saaf-suthri list type ki, aur daam ko column me laane ke liye bahut saare spaces daale. Page par wo saaf list gayab hai.

Wajah ye hai: browser file ke har Enter aur spaces ki har lambi kataar ko **ek** space bana deta hai.

```html
<p>
  Lunch      is
  at 1.
</p>
<p>Bring water.</p>
```

Page par do lines dikhti hain: "Lunch is at 1." aur "Bring water." Ye sirf tags ne banayi hain.

**`index.html` me dono dibbe theek karo:**

- **List.** Chaaron cheezon me har ek ko apna `<p>` do. Spaces se column nahi banta, isliye daam se pehle ek dash likho, dono taraf ek-ek space ke saath:
  - `Bhel puri - 20 rupees`
  - `Lemon water - 10 rupees`
  - `Sweet corn - 25 rupees`
  - `Paper windmill - 15 rupees`
- **Peela dibba.** Ek vaakya teen paragraph me kat gaya hai. Use phir se **ek** `<p>` banao. File me use teen lines par rehne de sakte ho; page ko fark nahi padta.

Koi paragraph khaali na ho, isliye naye paragraphs ke bahar purana `<p>` mat chhodo. Yahan sirf `<p>` use karo. Heading aur `<div` wali lines ko rehne do; `<div>` bas ek saada dibba hai.

Ant me list me chaar safed pattiyan dikhti hain. Pehli `Bhel puri - 20 rupees` hai, aur `Lemon water - 10 rupees` uske neeche hai.
