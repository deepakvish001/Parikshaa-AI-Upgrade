**Dhoondho ki ek phone par ek hi message kai baar kyun aata hai aur app din bhar slow kyun hota hai, aur theek karo; baaki har jawab waisa hi rahe.** Token counter wala batata hai:

"Subah sab theek rehta hai: token 1 ko ek message gaya ki prasad taiyaar hai. Smt. Kamala Tiwari ne token 9 liya, aur unka phone **nau baar** baja, har baar token 9 ke liye. Shaam tak log haath jodte hain ki ab bas karo. Aur din bhar kitchen ka purana computer dheema hota jaata hai, jab tak hum use band karke phir se chalu na karein. Uske baad phir sab theek."

**App ko kaise chalna chahiye**

- `POST /api/tokens` `{"name", "phone", "plates"}` agla number deta hai (`201`), 1 se shuru. `POST /api/tokens/9/ready` use ready karta hai, `POST /api/tokens/9/collected` use board se hataata hai (`204`). `GET /api/tokens` hi board hai.
- Token ready hote hi uske phone par **ek** message jaata hai, chahe Ready dobara dab jaaye; aur kisi ko nahi jaata. Token ghanton ruk sakta hai, phir bhi use apna message milta hai.
- `GET /api/activity` aakhri 20 lines dikhata hai, sabse nayi pehle: `{"at": "10:42", "text": "Token 9 is ready"}`.
- Din me kitne bhi token aayein, `GET /ops` me `listeners` 10 ya usse kam rehta hai, aur `activity`, yaani memory me rakhi lines, 50 ya usse kam. `GET /ops/messages?to=9000000009` dikhata hai ki ek phone ko kya-kya bheja gaya.

`day.js`, `sms.js` (SMS company ki jagah), `ops.js` aur style sheet fixed hain. Server `process.env.PORT` par sunta hai.
