## Pehle maine kya dekha

Page ke baare me Vinod sahi hain. Rohit ban kar sign in karne par mujhe apni bookings aur ek hi button dikhta hai, Cancel. `public/app.js` me doosra button sirf office ke liye banta hai:

```js
if (me.role === "staff") state.append(vanPicker(booking), buttonFor(booking, "Mark delivered", "delivered"));
```

Par history me `30412` hai, aur wo number server khud sign in se likhta hai. Yaani request Rohit se hi aayi thi. Bas kisi button se nahi aayi.

## Phir maine kya poochha

Raju ka button bhejta kya hai? Network tab me: `PATCH /api/bookings/512`, saath me `{"status": "delivered"}`. Phir maine wahi request Rohit ban kar browser ke console se bheji:

```js
await fetch("/api/bookings/512", { method: "PATCH", headers: { "content-type": "application/json" }, body: '{"status":"delivered"}' });
```

Jawab `200` aaya. Page request bhejne ka sirf ek tareeka hai. Jo console khol sakta hai, wo doosra likh sakta hai.

## Galti kahan thi

`routes/bookings.js` me. History wala route `staffOnly` ke peeche hai, aur poora `/api/office` bhi. `PATCH` ka apna check hai, par uske do kaamon me se sirf ek ke liye:

```js
if (status === "cancelled" && person.role !== "staff" && booking.customer !== person.number) {
```

`delivered` ke liye kuch poochha hi nahi jaata. Phir maine routes ki list ek baar aur padhi, sirf ye dekhte hue ki path aur function ke beech kya khada hai. `PUT /:id/van` me bhi wahan kuch nahi hai. Uski report abhi kisi ne nahi ki: koi bhi customer padosi ka cylinder doosri van par daal sakta tha.

## Repair

Ek hi route do tarah ke logon ke kaam aata hai, isliye rule ko dekhna hoga ki maanga kya ja raha hai:

```js
if (person.role !== "staff") {
  if (status !== "cancelled") return res.status(403).json({ error: "Office only" });
  if (booking.customer !== person.number) return res.status(404).json({ error: "No such booking" });
}
```

Ye wo ek cheez batata hai jo customer kar **sakta** hai, aur baaki sab mana karta hai. Agle saal teesra status juda to wo customers ke liye tab tak band rahega jab tak koi use khole nahi. Van wale route ko apne padosiyon ki tarah `staffOnly` mil jaata hai.

## Jaldi wale repair kyun kaafi nahi

- **Poore `PATCH` par `staffOnly`.** Ab customers cancel nahi kar paate, aur phone bajne lagta hai.
- **"Sirf apni booking".** Rohit to ruk gaya, par Rekha apne hi cylinder ko delivered likh sakti hai.
- **Roles ki table, `cancelled: ["staff", "customer"]`.** Role sahi hai, par booking *kiski* hai ye kho gaya, aur koi bhi kisi ki bhi cancel kar deta hai.
- **Sirf report wala route.** Van khuli reh jaati hai.
- **Button ko aur achhe se chhupana.** Raasta button se tha hi nahi.

## Agli baar jaldi kaise dikhe

Saare routes ek ke neeche ek likho, aur har ek ke saamne ye ki use kaun bula sakta hai. Jis route ka jawab nahi, wo turant dikh jaata hai. Aur page jo cheez kisi se chhupata hai, wahi request usi insaan ban kar bhejo: server ko khud mana karna chahiye.

## Poora solution

[[code-tabs]]
