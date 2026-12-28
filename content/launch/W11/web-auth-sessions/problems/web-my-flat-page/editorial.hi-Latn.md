## Idea

Har private page ka pehla sawaal ek hi hai: yeh kaun hai? Agar yeh ek hi baar likha ho, ek function me jo routes se pehle chalta hai, to kisi route me chhoot nahi sakta. Aise function ko **middleware** kehte hain. Wo do me se ek kaam karta hai: ya jawab deta hai, ya `next()` bulata hai. Dono kabhi nahi.

## Ek-ek kadam

**1. Cookie se person tak.** Cookie se id milti hai, `sessions` use person ki id me badalta hai, aur records us id se person dete hain:

```js
const personId = sessions.get(sid);
const person = personId ? await findPerson(personId) : null;
```

**2. Koi nahi mila: jawab do aur ruko.** `return` yahan `401` se bhi zyada zaroori hai. Uske bina function aage `next()` tak chala jaata hai, aur mana karne ke peeche route apna kaam kar deta hai. Anjaan aadmi "Please log in" padhta hai, aur door khul chuka hota hai.

**3. Koi mila: use aage do.** `req` sirf isi ek request ka hai, isliye `req.person` kisi aur ke person se mil nahi sakta. Function ke bahar ka variable sab requests ka ek hi hota hai. Jab agla visitor bina cookie ke aata hai, tab bhi usme pichhla visitor baitha hota hai.

**4. Har baar records se poocho.** Session me sirf person ki id hai. Agar usme person ki copy hoti, to badla hua naam purana hi dikhta, aur jo society chhod gaya wo tab tak door khol paata jab tak uska login zinda hai. Keemat hai har request par ek aur read, aur wo chhoti hai.

**5. Safai karo.** Hataye gaye person ki id ab kabhi kaam ki nahi hogi. Use `sessions` se nikaal do.

## Aam galtiyan

- **Person ko ek `Map` me yaad rakhna** "kyunki records slow hain". Yeh wahi purani copy hai, bas doosri jagah.
- **Hataye gaye person ko alag message dena.** "Your account was deleted" purani cookie wale ko zaroorat se zyada bata deta hai.
- **Page par sirf button chhupa dena.** `POST /my/door` koi bhi page ke bina bhej sakta hai.

Kaam par bahut se Express apps me yeh kaam `passport` karta hai, aur person ko `req.user` me rakhta hai. Log `app.use("/my", needPerson)` bhi ek hi baar likhte hain, taaki agle saal joda gaya page pehle din se band rahe. Asli server person ko hataate hi uske sessions bhi khatam kar deta hai.

## Poora solution

[[code-tabs]]
