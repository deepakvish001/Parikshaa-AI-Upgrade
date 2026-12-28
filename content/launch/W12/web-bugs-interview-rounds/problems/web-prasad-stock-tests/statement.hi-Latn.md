**Interviewer:** "Aapke paas ek ghanta hai. Ye Vrindavan ki Shri Annakshetra kitchen ke store-room ka app hai, aur ek note. Mujhe pehle tests chahiye, jo is app par red hon. Phir app theek karo."

**Bhagwati Prasad, store-keeper:** "Monday ko humne 20 kg ghee maanga aur tha 15. App ne mana kiya, bilkul sahi, par phir usne **0 kg** dikhaya! Aur Tuesday ko ek ladke ne -5 type kiya, aur app me shelf se 5 kg zyada ho gaya."

**Rules**

- `GET /stock/ghee`: `{"item": "ghee", "kg": 15, "batches": [{"kg": 5, "goodTill": "2026-11-22"}, …]}`, jo sabse jaldi kharab hoga wo pehle. Batch apne `goodTill` wale din tak achha hai; uske baad wo na dikhta hai, na gina jaata hai, na diya jaata hai.
- `POST /stock/out` `{"item", "kg"}` pehle sabse jaldi kharab hone wale batch se leta hai: `200` aur jo bacha, `{"item": "ghee", "kg": 12}`. Saara bhi ja sakta hai; khaali batch gaayab ho jaata hai.
- Jitna hai usse zyada: `409`. `kg` 0 se bada number nahi (`-5`, `0`, `"5"`): `400`. Dono me kuch nahi badalta. Error ke shabd kabhi bhi badal sakte hain.
- `GET /stock/low`: `[{"item", "kg", "least"}]`, wo items jo apne least se kam hain; theek least ke barabar low nahi hai.

**`stock-test.js` likho** aur `stock.js` aur `routes.js` theek karo. `node stock-test.js` khud khatam hona chahiye: har rule sahi ho to exit code 0, warna koi aur. Hum aapke tests doosre apps par bhi chalate hain, sahi wale aur toote hue. Sab me `makeStock({today, batches, least})` aur `makeApp(stock)` hain; HTTP se test karo, jaise example karta hai.
