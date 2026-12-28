## Idea

"Kam se kam ek admin" kisi ek route ka rule nahi hai. Yeh **poori list** ka rule hai, aur teen routes ise tod sakte hain. Aur jis rule ko pehle dekho aur baad me us par kaam karo, wo beech me toot sakta hai: dono requests do admin ginti hain, dono ko sab theek lagta hai, aur dono ek-ek hata deti hain.

Isliye do cheezein chahiye. Ek hi jagah jo rule jaanti hai, aur sawaal aur badlaav ke beech koi aur kaam par na ho.

## Ek-ek kadam

**1. Har badlaav ke liye ek hi function.** Wo badlaav list ki copy par karta hai aur nateeja dekhta hai:

```js
Object.assign(person, fields);
if (!people.some(isAdmin)) return refuse(res, 409, "The society needs at least one admin");
```

Yeh poochta hai "kya uske baad sab sahi hoga?" Role hatane, nikaalne, jaane ya apni hi id ke liye alag cases nahi chahiye. `isAdmin` role **aur** state dono dekhta hai, kyunki jo ja chuka hai uska role list me bana rehta hai.

**2. Ek waqt me ek request.** `last` pichhli request ka promise hai. Agli tab shuru hoti hai jab wo poori ho jaaye, aur khud `last` ban jaati hai. Teeno routes ise share karte hain: har route ki alag queue hoti, to ek admin ja sakta tha aur usi waqt doosra role chhod sakta tha. `catch` bhi zaroori hai, warna ek fail hui request apne baad wali sabko rok deti.

**3. Kaun pooch raha hai? Apni baari par poocho.** `whoIs` intezaar se pehle chale, to baari aane tak uska jawab purana ho chuka hota hai. Jis admin ka role beech me hat gaya wo phir bhi doosron ko hata deta. Right usi pal check hota hai jis pal wo use hota hai.

## Attacker kya try karta hai

Jis chor ke paas admin ka churaya hua login hai, wo ek saath bahut saari requests bhejta hai: baaki har admin ko nikaal do, isse pehle ki koi role wapas le. Queue use beech me koi jagah nahi deti. Role hatne ke baad agli hi request ko `403` milta hai.

## Aam galtiyan

- **Sirf ek route me ginna.** Phir aakhri admin `DELETE /me` se chala jaata hai.
- **Badlaav ke baad dobara ginna aur use wapas karna.** Ek pal ke liye koi admin nahi tha, aur ho sakta hai do requests dono apna badlaav wapas kar lein.

Yeh queue ek server process ke liye kaafi hai. Kai process hon to order database ko rakhna padta hai: ek transaction jo ginne se pehle committee ki row ko lock kare. Asli server aise kadam se pehle password bhi dobara poochta hai, aur likh leta hai ki yeh kisne kiya.

## Poora solution

[[code-tabs]]
