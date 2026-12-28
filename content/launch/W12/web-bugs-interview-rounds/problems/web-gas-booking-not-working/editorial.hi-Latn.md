## Pehle kya dikha

Chaar shabd ki shikayat, aur wo bhi poori sach nahi: meri apni booking ho gayi. To pehla sawaal "kya toota hai" nahi, balki "**kiske liye**" hai. Iska jawab log de sakta hai.

Maine log padh kar do list banayi. Booking par `201`: 52134, 52199, 417, 61002. Mana hua: 0417, 0093, 52210, aur 60118 ka ek cancel. Ek line sahi mana thi: 52199 ne phone ke do digit ulte likhe, turant mana hua, aur ek minute baad booking ho gayi.

Baaki sab me ek baat common hai, aur Rekha ne use do baar suna: *naam aata hai, phir kehta hai connection nahi hai.* Pehla form unhe jaanta hai, doosra nahi. Matlab log data me hain, aur dhundhna khud theek chalta hai.

## Phir kya poocha

Mana hue logon ne aisa kya type kiya jo baakiyon ne nahi kiya?

- 0417 aur 0093 zero se shuru hote hain: computer se pehle ke number.
- 52210 ka number aam hai, par phone `+91 ..067` hai. 11:36 par `0940..119` mana hota hai, aur wahi phone bina zero ke 38 second baad chal jaata hai.

Do tarah ke log, aur pehle aur doosre form ke beech ek hi jagah: `forms.js`.

## Galti kahan thi

```js
const consumerNo = Number(body.consumerNo);                      // "0417" becomes 417
const phone = String(body.phone ?? "").replace(/[\s-]/g, "");   // "+919811452067" stays whole
```

`connectionForm` digits ko text ki tarah leta hai aur phone ke aakhri das. `bookingForm` kisi aur din likha gaya aur wahi do field apne tareeke se saaf karta hai. Consumer number dikhta number jaisa hai par hai ek **naam**: use koi jodta ya guna nahi karta, aur uske zero ka matlab hota hai.

## Repair

Dono form ke liye ek hi padhne wala. Doosra form pehle se poochta hai aur sirf apni cheez jodta hai:

```js
const who = connectionForm(body);
if (who.error) return who;
```

Booking aur cancel dono `bookingForm` use karte hain, isliye dono theek ho gaye.

## Chhote repair kaafi kyun nahi

- **Chaar jagah tak zero wapas jodna** `417` ko `0417` bana deta hai, aur jo ghar kal book kar paata tha wo ab nahi kar paata.
- **Rakam ki tarah compare karna** 0288 aur 288 ko ek ghar bana deta hai. Unka phone ek hai, to dadi ko pote ka cylinder milta hai.
- **Sirf zero theek karna**: 10:20 aur 12:05 ki calls ek jaisi lagti hain, par unki wajah do hain.
- **Sirf booking ka route**: 11:36 par mana hua cancel bhi log me hai.

## Agli baar jaldi kaise dikhe

Shikayat chhoti ho to log ko do hisson me baanto, jinka kaam hota hai aur jinka nahi, aur fark dhundho. Aur app ko unke data se try karo, apne data se nahi.

## Poora solution

[[code-tabs]]
