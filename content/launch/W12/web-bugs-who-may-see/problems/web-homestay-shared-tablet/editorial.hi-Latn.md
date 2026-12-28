## Pehle maine kya dekha

Report do hain, isliye pehle wo li jo aasani se dikhti hai: khaana. Network tab khol kar maine Room 4 se sign in kiya.

- `POST /stay/sign-in`: `200`, saath me ek `Set-Cookie`.
- `GET /stay/bill`: `200`.
- `GET /kitchen/orders`: `401`.

Wahi guest, wahi pal, do jawab. To maine dono **requests** milayi. `/stay/bill` wali me `Cookie` header hai, aur `/kitchen/orders` wali me nahi. Kitchen Room 4 ko mana nahi kar raha. Use pata hi nahi chal sakta ki kaun poochh raha hai.

## Cookie ghar par kyun reh jaati hai

Kis request ke saath kaun si cookie jaayegi, ye browser tay karta hai, aur wo wahi maanta hai jo server ne cookie dete waqt kaha tha:

```
Set-Cookie: stay=…; Path=/stay; HttpOnly; SameSite=Lax
```

`Path=/stay` ka matlab: ise sirf `/stay` aur uske neeche ke addresses par bhejo. Ye line `sessions.js` se aati hai, aur tab tak sahi thi jab tak sab kuch `/stay` ke neeche tha. Kitchen ka address doosra hai.

## Doosri report

Sign out ke baad page khaali ho jaata hai, isliye pehle sab theek lagta hai. Par tablet **ek copy se** wapas aaya tha, aur usme dopahar wali cookie thi. To maine wahi kiya jo copy karti hai: cookie ki value likh li, sign out kiya, aur purani value phir se bheji.

```
curl -H "cookie: stay=…" localhost:3000/stay/bill
```

Bill aa gaya. Code me `endSession` browser se kehta tha ki cookie bhool jaao, aur bas itna hi. Server ke `Map` me, jo kehta hai "ye value Room 4 hai", wo line ab bhi thi. Cookie sirf ticket ka number hai. Jab tak wo number hamari list me hai, ticket chalega, dikhane wala koi bhi ho.

## Repair

Dono `sessions.js` me hain:

```js
const COOKIE = { httpOnly: true, sameSite: "lax", path: "/" };

export function endSession(req, res) {
  sessions.delete(req.cookies.stay);
  res.clearCookie("stay", COOKIE);
}
```

Ab `endSession` ko request bhi chahiye, taaki pata chale ki kaun sa sign in khatam karna hai. Isliye `routes/stay.js` me uski call bhi badalti hai. Cookie dena aur hataana, dono ek hi `COOKIE` se hote hain, aur ye zaroori hai: browser cookie tabhi hataata hai jab path wahi ho.

## Jaldi wale repair kyun kaafi nahi

- **Sirf path.** Kitchen chal gaya, aur ab purani copy se kitchen bhi khulta hai.
- **Room ke saare sign in khatam karna.** Copy bekaar ho gayi, par Mrs Kapoor ka phone bhi, jabki wahan unhone sign out kiya hi nahi.
- **Kitchen ke liye doosri cookie, `room=4`.** Ye aisa number hai jo koi bhi likh sakta hai. Browser ke tools me `room=2` likho, aur order Mathew ji ke bill par.

Live karte waqt ek baat: browser me purani `/stay` wali cookie ho sakti hai, aur wo lambe path wali cookie pehle bhejta hai. Ye wali browser band hote hi chali jaati hai. Agar wo hafton rehti, to main nayi cookie ko naya naam deta.

## Agli baar jaldi kaise dikhe

Jab ek address kahe "signed in" aur doosra kahe "nahi", to code padhne se pehle dono requests milao. Aur Sign out ko **purani cookie** se test karo, page se nahi: page sirf itna dikhata hai ki browser bhool gaya.

## Poora solution

[[code-tabs]]
