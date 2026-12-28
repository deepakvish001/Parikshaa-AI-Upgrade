## Pehle kya dikha

Screen ek receipt ka number batati hai, to maine use padha: receipt 41 Mrs Pinto ki hai, 9 March 2024 ki, **MG-1184** ke liye. Wo teesra cylinder tha. `409` ka jawab unke baare me sach hai, aur jo wo laayi uske baare me jhooth.

Phir maine poocha ki unke paas aisa kya hai jo Anil Naik ke paas nahi. Dono ke teen cylinder hain aur koi khula bill nahi. Unki ek purani receipt hai.

## Pehla bug kahan tha

`returns.js` ne cheez ke baare me nahi, maalik ke baare me poocha:

```js
const [earlier] = receiptsOf(connection.consumerNo);
if (earlier) return refuse(409, ...);
```

Jo saare cylinder ek hi din laata hai, use ye kabhi nahi milta. Sawaal ye hona chahiye: kya kisi purani receipt me **inhi** cylinders me se koi hai?

```js
receiptsOf(connection.consumerNo).find((receipt) => receipt.serials.some((serial) => serials.includes(serial)))
```

## Phir kya poocha

Ab jawab `201` hai, aur yahin man karta hai ki "ho gaya" likh dein. Par ye raasta abhi-abhi khula hai: koi doosra return us line ke aage kabhi gaya hi nahi. Isliye main deposit haath se jod kar ant tak chala. 1,700 + 2,200 matlab 3,900. Receipt par 5,150 tha. Fark 1,250 ka hai, yaani MG-1184 ka deposit, jo 2024 me laut chuka.

## Doosra bug kahan tha

```js
const deposit = depositPaid(connection) - total(staying);
```

"Aaj tak jitna diya, usme se jo customer ke paas rahega wo ghatao" tabhi tak sahi hai jab tak pehle kuch na lauta ho. Pehla bug theek yahi pakka karta tha, aur isliye doosre ko chhupaye rakhta tha. Seedhe jod me aisi koi shart nahi:

```js
const deposit = total(connection.cylinders.filter((cylinder) => serials.includes(cylinder.serial)));
```

`depositHeld(connection) - total(staying)` bhi sahi hai.

## Chhote repair kaafi kyun nahi

- **Sirf mana karne wali line**: Mrs Pinto khush hokar ghar jaati hain, 1,250 rupaye zyada lekar.
- **Mana karna hi hata dena**: ek hi cylinder ka paisa roz liya ja sakta hai.
- **Tabhi mana karna jab saare purane hon**: naye cylinders ke beech ek purana serial nikal jaata hai.
- **Purani receipts ka diya paisa ghatana**: Mrs Pinto par sahi baithta hai aur Cafe Zuari par galat. Uske pehle deposit 1,700 me se 600 ke bill kaat liye gaye the, isliye receipt 47 ne sirf 1,100 diye.

## Agli baar jaldi kaise dikhe

Jab aap koi band raasta kholte ho, to uske peeche ka hissa kisi ne test nahi kiya hota. Usi request ke peeche aakhri asar tak jao: jawab, account, receipts ka jod. Aur sahi number haath se nikaalo, screen wala number dekhne se *pehle*.

## Poora solution

[[code-tabs]]
