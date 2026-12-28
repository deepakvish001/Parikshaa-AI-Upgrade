## Humne kya dekha

Ek screen par do galat cheezein. Status `200` hai aur log khaali, isliye page nahi, `GET /api/ledger` ki body padhte hain:

```
{"family":"Tiwari","date":"2026-11-21","paid":40000,"total":null,"no":101,"balance":null}
{"family":"Khan","date":"2026-12-12","paid":240000,"total":209000,"no":104,"balance":-31000}
```

Pehli line chaunkati hai. Server Tiwari ke liye 0 nahi kehta, wo `null` kehta hai: "mujhe nahi pata". Page `null` ko paise ki tarah likhta hai, aur wo ₹0 ban jaata hai. Yaani "pata nahi" ban gaya "sab chukta".

## Agla sawaal

**Khan.** ₹2,40,000 theek ₹80,000 ka 3 guna hai. 3 jaisa poora number ittefaq nahi hota, to teen kya hai, ye dhoondhte hain: Khan ke teen extras hain. Total ₹39,000 zyada hai, yaani saare extras ek baar aur, aur payments do hain. Har list utni baar gini gayi jitni doosri lambi hai. Query ko doosre `$unwind` ke baad rokkar dekhte hain:

```
{"extra":"Stage flowers","extraRs":18000,"paid":50000}
{"extra":"Stage flowers","extraRs":18000,"paid":30000}
{"extra":"Welcome drinks","extraRs":9000,"paid":50000}
{"extra":"Welcome drinks","extraRs":9000,"paid":30000}
{"extra":"Ice cream counter","extraRs":12000,"paid":50000}
{"extra":"Ice cream counter","extraRs":12000,"paid":30000}
```

Ek wedding, chhe documents: har extra har payment ke saath. Mishra ke paas dono ek-ek hain, aur 1 guna 1 hota hai 1. Isliye wo sahi hai.

**Tiwari.** Us document me `discount` hai hi nahi. Wo tab likha gaya jab ye field nahi thi. Pipeline me number minus gayab field `null` hota hai, aur `null` aage balance tak chala jaata hai.

## Theek kaise kiya

Kuch kholne ki zaroorat hi nahi. `$sum` document ke andar ki list ko jod sakta hai, aur booking ek hi document rehti hai:

```js
extras: { $sum: "$extras.rupees" },
paid: { $sum: "$payments.rupees" },
```

Aur jo discount nahi hai uske liye hum batate hain ki kya ginna hai:

```js
{ $ifNull: ["$discount", 0] }
```

## Jo repair sirf sahi lagte hain

- **`$sum` ki jagah `$addToSet`**, taaki copies hat jaayein. Khan sahi ho gaye, jab tak koi ₹20,000 do baar na de. Do barabar rakam ek rakam nahi hoti.
- **`$unwind` se pehle sirf payments jodna.** Ab `paid` sahi hai, par total har payment ke saath ab bhi badhta hai.
- **Total aur balance ke chaaron taraf `$ifNull`.** `null` gaya, aur ab server khud 0 kehta hai. "Nahi hai" kehne ki jagah wo field hai jo gayab hai, nateeja nahi.
- **Payments se shuru karna.** Chhota aur tez, aur Verma family, jisne abhi kuch nahi diya, ledger se gayab. Phone to unhi ko karna hai.

## Agli baar jaldi kaise dikhe

Har total ko aisi booking se test karo jisme **dono** lists me do ya zyada cheezein hon. Ek-ek ke saath ye galti dikh hi nahi sakti. Jab koi jod galat ho, use sahi jod se divide karo: poora number aaya to rows guna hui hain. Aur jab collection me nayi field aati hai, purane documents ko wo apne aap nahi milti. Ya to usi din unme bhar do, ya har padhne wala bataye ki uske na hone ka matlab kya hai.

[[code-tabs]]
