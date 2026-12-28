## Pehle maine kya dekha

Maine wahi kiya jo Farida ne kiya tha. `40218` se sign in kiya aur `/?bill=7013` khola. Padosi ka poora bill saamne aa gaya.

Phir maine Network tab me page ki requests dekhi. Teen thi, aur unme se ek ajeeb thi:

- `GET /api/me` ne Farida bataya. Yaani sign in sahi hai.
- `GET /api/bills` me sirf bill 7096, 7031 aur 6948 the. Yaani list bhi sahi hai.
- `GET /api/bills/7013` ne `200` diya, aur andar Mahesh Tiwari ka naam tha.

Page wahi dikhata hai jo use milta hai. Galti teesre address ke peeche hai.

## Galti kahan thi

`bills.js` me list poochhti hai ki bill kiska hai, akela bill nahi poochhta:

```js
const bill = findBill(req.params.id);
if (!bill) return res.status(404).json({ error: "No such bill" });
res.json(bill);
```

In saare routes se pehle `signedIn` khada hai, isliye ye safe lagte hain. Par wo ek hi sawaal ka jawab deta hai: *kaun poochh raha hai?* Doosra sawaal koi nahi poochhta: *kya ye insaan ye bill dekh sakta hai?* Address ka number visitor khud likhta hai. Wo batata hai ki use kya chahiye, ye nahi ki uska kya hai.

Ab kaam ka sawaal: **`findBill` ko aise aur kaun use karta hai?** Receipt, kuch hi line neeche. Usme bhi wahi chhed hai, aur wo naam aur address bhi chhaapti hai.

## Repair

Ek function dono sawaalon ka jawab deta hai, aur bill ka number lene wala har route usi se hokar jaata hai:

```js
function billFor(person, id) {
  const bill = findBill(id);
  return bill && maySee(person, bill) ? bill : undefined;
}
```

Ab doosre ka bill `undefined` hai, bilkul us bill ki tarah jo hai hi nahi. Isliye dono par wahi `404` aur wahi words aate hain. Receipt me ye `409` se pehle aata hai: warna "not paid yet" ajnabi ko bata deta ki bill hai, aur padosi ne paise nahi diye.

## Jaldi wale repair kyun kaafi nahi

- **Sirf bill theek karna.** Report bill ki baat karti hai, isliye receipt khuli reh jaati hai.
- **`403`, "not your bill".** Bill ke andar ka to chhup jaata hai, par pata chal jaata hai ki kaun se number maujood hain. Rules `404` maangte hain.
- **Sirf consumer number milana.** Office apne siwa har bill se bahar ho jaata hai, aur uska apna koi bill hai hi nahi.
- **Naam milana.** Tab tak chalta hai jab tak do Sunita Patel gas nahi lete.
- **`app.js` me chhupana.** API ka address seedha kholne wale ko bill ab bhi milta hai.

## Agli baar jaldi kaise dikhe

Jis route me `:id` ho, use **do** logon ke sign in se chala kar dekho. Ek hi test login ho to ye galti dikh hi nahi sakti. Aur code padhte waqt id se hone wale har lookup ko dekho: usi line me, ya jis function ko wo line bulati hai usme, insaan bhi hai ya nahi?

## Poora solution

[[code-tabs]]
