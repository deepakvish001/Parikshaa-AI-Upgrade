## Humne kya dekha

Status sahi, `201`, log khaali, aur receipt kisi aur ki. Akele insaan ke saath ye kabhi nahi hota. Report ka yahi sentence sabse achha clue hai. Jis galti ko ek saath do log chahiye, wo kisi aisi cheez ki hai jo dono me saajhi hai.

## Agla sawaal

Pehle ise apni marzi se karke dikhao. Do requests, ek saath:

```js
await Promise.all([pay(12, 2000), pay(27, 1500)]);
```

Dono jawab, aur phir 241 ki copy:

```
{"no":241,"roll":27,"name":"Bilal Ahmed","amount":1500,"balance":5000}
{"no":242,"roll":27,"name":"Bilal Ahmed","amount":1500,"balance":5000}

{"no":241,"roll":27,"name":"Bilal Ahmed","amount":1500,"balance":7000}
```

Dono jawab me Bilal ka naam, par baaki paise ki list sahi hai. Yaani paisa sahi jagah gaya, sirf receipt mix hui. Copy me to Bilal ka amount aur Asha ka balance saath hain. Ye ek galat row nahi, ek me do receipts hain.

Ab `services/receipts.js`. File me sabse upar, har function ke bahar, `const receipt` hai. File ek hi baar load hoti hai, to poore server ke liye aisa ek hi object hai. `payFee` usme roll, naam aur amount likhta hai aur phir ledger ka intezaar karta hai. `await` par Node ruka nahi rahta. Wo agli request ka kaam karta hai, aur ye hota hai:

| Asha ki request | Bilal ki request |
|---|---|
| roll 12, Asha, 2000 likhti hai | |
| ledger ka intezaar karti hai | roll 27, Bilal, 1500 likhti hai |
| apna number likhti hai, object bhejti hai | ledger ka intezaar karti hai |

Jo jaata hai wo object waisa hai jaisa Bilal ne chhoda. `const` hone se kuch nahi bachta: `const` naam ko pakadta hai, andar ki cheez ko nahi. `copyOf` bhi wahi object use karta hai, to purani receipts bhi mix hoti hain.

## Theek kaise kiya

Jo ek request ka hai wo function ke andar rahta hai. Tab har call ka apna hota hai:

```js
const balance = await lowerDue(roll, amount);
const no = await addReceipt({ roll, amount, balance });
return { no, roll, name: student.name, amount, balance };
```

`copyOf` me bhi yahi: `return { ...saved, name: student.name }`. Upar wala object hat jaata hai.

## Jo repair sirf sahi lagte hain

- **Sirf naam ko apne variable me rakhna.** Naam ab sahi hai, aur uske neeche kisi aur student ka amount. Ye aur bura hai, kyunki koi dobara nahi dekhta.
- **`return { ...receipt }`.** Copy to hai, par intezaar ke baad bani. Wo wahi copy karti hai jo doosri request ne likha.
- **Payments ki queue.** Payments sahi hain, aur saare counters ek doosre ka intezaar karte hain. Purani receipts ki copy ab bhi mix hoti hai.
- **Har roll number ke liye ek object.** Phir papa aur mummy ek hi bachche ki fees do counters par dete hain, aur phir mix.

## Agli baar jaldi kaise dikhe

Har file ka upar wala hissa padho. Koi `let`, ya aisa object jisme functions likhte hain, server use karne wale sab logon ka saajha hai. Settings ke liye theek hai, kisi insaan ke data ke liye kabhi nahi. Aur jo address kuch likhta hai use ek baar do requests ke saath ek hi `Promise.all` me test karo.

[[code-tabs]]
