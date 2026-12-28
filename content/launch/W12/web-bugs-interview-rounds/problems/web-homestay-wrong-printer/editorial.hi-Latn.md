## Pehle kya dikha

Hegde ji ko do baaton ka yakeen hai: slip galat hai, aur galti printer ki hai. Pehli baat sach hai, doosri andaaza. Isliye maine wahi stay bina printer ke maanga, `GET /api/stays/2/bill`:

```json
{ "in": "2026-10-03", "out": "2026-10-05", "leftAt": "9:30", "nights": 3, "toPay": 5040 }
```

Bill me hi teen raatein hain. `slip.js` to `bill.dates` ki har date ki ek line chhapta hai: usne galat bill ko sach-sach chhaapa. Printer ki wajah se log bas use *padhne* lage.

## Phir kya poocha

Iyer ji hi kyun, Fernandes family kyun nahi? Maine dono stays saath rakhe. Dono do raat soye. Asli fark time ka hai: wo `10:15` par gaye, ye `9:30` par. Desk time waise hi likhta hai jaise log bolte hain, aage zero ke bina.

## Galti kahan thi

`bill.js` raatein `nights.js` se leta hai, aur wahan time faisla karta hai:

```js
stay.leftAt > CHECK_OUT   // "9:30" > "11:00"
```

Dono taraf text hai, aur text letter by letter compare hota hai. `"9"` `"1"` ke baad aata hai, isliye computer ke liye 9:30, 11:00 se late hai. `"10:15"` aur `"11:00"` ka jawab sanyog se sahi aata hai. Jo bhi das baje se pehle gaya, usi se late check-out ka paisa liya gaya, aur kisi se nahi.

## Repair

Time ko number bana kar compare karo:

```js
function minutes(time) {
  const [hours, rest] = time.split(":").map(Number);
  return hours * 60 + rest;
}
```

## Chhote repair kaafi kyun nahi

- **Slip me**, ya bill me, **ek raat ghata dena** baaki jagah galti chhod deta hai. `month.js` bhi wahi `nightsOf` poochta hai: calendar me Pepper room 1 November ko bhara dikhta tha jabki khaali tha, aur mahine ki income zyada thi. Bas kisi ne abhi shikayat nahi ki thi.
- **Sirf ghanta compare karna** (`9 > 11`) 11:30 ko late nahi maanta.
- **Ginti naye sire se likhna** beech ka chhota niyam kho deta hai: din bhar ka kamra ek hi raat hai, chahe 17:30 par chhode.
- **Check-out par zero jodna** sirf aane wale guests ko theek karta hai. Register me purane time pehle se hain.

## Agli baar jaldi kaise dikhe

Har shikayat par poocho: jo cheez galti dikha rahi hai, kya galti wahi bana bhi rahi hai? Ek-ek kadam peeche jao (slip, bill, nights) jab tak wo jagah na mile jahan value sahi andar jaati hai aur galat bahar aati hai. Aur kisi function ko theek karne se pehle dhundho ki use aur kaun bulata hai: yahan isi se do aur jagah wahi galti mil jaati hai.

## Poora solution

[[code-tabs]]
