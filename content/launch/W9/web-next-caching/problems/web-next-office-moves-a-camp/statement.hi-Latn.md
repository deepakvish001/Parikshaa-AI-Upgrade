Camps ki planning Pune ke ek office me hoti hai. Usse poochhne me waqt lagta hai, isliye site jawab 15 minute rakhti hai: kuch na badle to ye kam hai, camp ka din badal jaaye to zyada. Ab se office har badlav ke baad `POST /api/changed` call karta hai. Do files poori karo, taaki is call se sahi jawab naye hon, aur sirf wahi.

- **`lib/camps.ts`** me home page aur camp ke page ke rakhe hue functions hain. Unke jawab utni der rahein jitni profile `max` kehta hai, yaani 30 din, isliye `/` ke jawab me `s-maxage=2592000` hota hai. Aur unhe aise naam do jinse unhe dhoondha ja sake.
- **`app/api/changed/route.ts`** ko camp ka `slug` milta hai, aur kabhi-kabhi `"urgent": true`. Uska jawab waisa hi rehta hai.

**Aam badlav**, `{"slug": "nashik"}`: koi nahi rukta. Pehle visitor ko rakha hua page milta hai, aur tab tak naya laaya jaata hai. Ek pal baad camp ka page aur list, dono naya din dikhate hain.

**Urgent badlav**, `{"slug": "nashik", "urgent": true}`: agla hi visitor naya din dekhta hai, dono pages par.

Dono cases me kisi **doosre** camp ka rakha hua page wahin rehta hai, aur office se uske baare me phir nahi poochha jaata. `/api/reads` dikhata hai ki kitni baar poochha gaya.

**Example.** Office Nashik ko `24 January` par le jaata hai (`PUT /api/office/nashik`) aur `/api/changed` call karta hai. Do visits ke baad `/` par `Nashik, 24 January` hai, aur Alibag ke liye koi naya sawaal nahi hua.
