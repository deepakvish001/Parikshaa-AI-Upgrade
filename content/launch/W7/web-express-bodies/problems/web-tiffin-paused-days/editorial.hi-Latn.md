## Idea

Id ek cheez ka naam hai. Log use sambhal kar rakhte hain: khule tab me, message me, kaagaz par. Agar naye pause ko kisi deleted pause ka id mil jaaye, to purana Cancel button galat insaan ka pause hata dega. Isliye server ko yaad rakhna hai ki usne aakhri id kaun sa diya, aur ye baat list se alag rakhni hai, kyunki list chhoti ho sakti hai.

## Ek-ek kadam

**1. Ek variable me gino.** Jo import hua hai use nayi value nahi di ja sakti, isliye `lastId` ko apne `let last` me copy karo. Har naye pause se pehle ek jodo.

**2. Delete karne se pehle dekho.** Kuch na mile to `findIndex` ka jawab `-1` hota hai. `splice(-1, 1)` peeche se ginta hai aur **aakhri** pause hata deta hai. Isliye pehle poochho:

```js
if (index === -1) return res.status(404).json({ error: "No such pause" });
```

**3. Batao ki kaam ho gaya.** `204` ka matlab hai: sab theek hai, aur padhne ko kuch nahi. Uski body kabhi nahi hoti, isliye jawab ko `end()` se khatam karo.

## Aam galtiyan

- **Index dekhe bina `splice`.** Cancel do baar dab gaya, aur kisi aur ko us din tiffin mil gaya jab wo bahar hai.
- **Sabse bada id plus ek.** Ye tab tak chalta hai jab tak sabse naya pause delete na ho: phir wahi id dobara mil jaata hai.
- **Jo id kisi ka nahi, us par bhi `204`.** Kuch APIs aisa karti hain, par yahan poochhne wale ko jaanna hai ki kuch mila hi nahi.
- **Akela `res.status(204)`.** Ye status rakhta hai par kuch bhejta nahi, isliye poochhne wala intezaar karta rehta hai.

## Poora solution

[[code-tabs]]

Kaam par ye ginti aam taur par database aapke liye rakhta hai.
