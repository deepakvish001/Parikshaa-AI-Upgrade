## Idea

Har method ek vaada karta hai, aur jin programs ne aapki API kabhi dekhi bhi nahi, wo us vaade par bharosa karte hain:

| Method | Vaada |
|---|---|
| `GET` | Sirf dekhta hai. Koi bhi kabhi bhi khol sakta hai: search ka robot, ya browser jo link pehle se load kar leta hai |
| `PUT` | "Is address par ye rakha ho." Ek baar bhejo ya paanch baar, ant me baat wahi |
| `DELETE` | "Yahan kuch na ho." Ek baar ya paanch baar, yahan kuch nahi hai |
| `POST` | Koi vaada nahi. Do baar bhejo to do cheezein ban sakti hain |

Isliye kharab line par jawab na aaye to caller `PUT` seedha dobara bhej sakta hai. `POST` ke baad use pehle poochna padta.

## Ek-ek kadam

**1. Har plate ki ek jagah.** Plate caller chunta hai, isliye address stall banne se pehle hi pata hai. Plate se stall tak ka `Map` yahan sahi baithta hai: ek plate usme do baar aa hi nahi sakti.

**2. `PUT` poori cheez rakhta hai.** Naya stall sirf address aur body se banao. Purane ko dekho hi mat:

```js
const { owner, food, phone = null, tables = 0 } = req.body;
const stall = { plate, owner, food, phone, tables };
```

Jo field nahi aayi wo apni shuruaati value par laut jaati hai. Sirf bheji hui fields badalna ek doosre method ka kaam hai, `PATCH` ka.

**3. `201` ya `200`.** Plate pehle se hai ya nahi, ye set karne se **pehle** poocho. Baad me to wo hamesha hogi.

**4. `DELETE`.** `Map.delete` stall hatata bhi hai aur batata bhi hai ki kuch tha ya nahi, to ek hi line me dono kaam. `204` ka matlab hai "ho gaya, aur padhne ko kuch nahi", isliye ant me `.end()`. Doosre `DELETE` ko `404` milta hai. Isse vaada nahi tootta: vaada is baat ka hai ki server par kya bacha, status ka nahi.

**5. `GET` me kuch nahi.** `visits` ki ginti hat gayi, aur `/remove` wala address bhi. Kuch badalna ho to method bhi wahi bole.

## Aam galtiyan

- **`PUT` me `{ ...old, ...req.body }`.** Naye stall me phone hai hi nahi, phir bhi purana number pada rehta hai.
- **`{ plate, ...req.body }`.** Body ki `plate` address wali ko daba deti hai, aur stall rakha ek naam se jaata hai, dikhta doosre naam se.
- **Stall ko sirf "hata hua" mark karna.** Phir har route ko ye nishaan yaad rakhna padta hai. Ek me bhoole, aur dobara bane stall ko `200` mil jaata hai.
- **`200` aur "Stall removed"**, jabki baat `204` ki hui thi. Caller ko ek body padhni padti hai jo kuch nahi batati.

## Poora solution

[[code-tabs]]
