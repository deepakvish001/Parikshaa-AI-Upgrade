## Idea

Routes se pehle tay karo ki **server ko kya yaad rakhna hai**. Yahan ek list kaafi hai: li hui seats, us order me jisme log baithe. Uska pehla element agla uthne wala hai. Khaali seats isi list se nikalti hain, isliye dono me kabhi farak nahi aa sakta.

## Ek-ek kadam

**1. Memory.** Wo routes ke bahar rehti hai, aur `SEATS` program ke bahar se aata hai. Environment me sirf text hota hai, isliye ek baar use number bana lo:

```js
const SEATS = Number(process.env.SEATS);
let taken = [];
```

**2. Khaali seats.** 1 se `SEATS` tak chalo aur wo rakho jo li hui nahi hain. List tab khud hi sorted hoti hai, aur uska pehla element sabse chhoti seat hai.

**3. Seat lena.** Pehle inkaar, `return` ke saath, phir badlaav, phir jawab:

```js
const free = freeSeats();
if (free.length === 0) {
  return res.status(409).json({ error: "No seat is free" });
}
taken.push(free[0]);
res.status(201).json({ seat: free[0] });
```

**4. Uthna.** `taken.shift()` pehla element nikaal kar wahi lautata hai. Ye wahi reader hai jo sabse der se baitha hai.

**5. Band karna, aur baaki sab.** `res.sendStatus(204)` bina body ke jawab deta hai. Aakhri `app.use` saare routes ke neeche hai, isliye anjaana address aur jaane hue address par galat method, dono wahin pahunchte hain.

## Ek hi pal me bahut log

Bees log ek saath button dabate hain. Kya do logon ko seat 1 mil sakti hai? Yahan nahi. Node ek waqt me JavaScript ka ek hi tukda chalata hai, aur route dekhne aur lene ke beech kisi cheez ka intezaar nahi karta. File ya database ke saath beech me ek `await` hota, aur tab ye sawaal waapas aata hai.

## Aam galtiyan

- **Agli seat `taken.length + 1`.** Pehle reader ke uthne tak ye sahi hai. Uske baad ek seat do logon ko mil jaati hai.
- **Sorted `taken`.** Saaf dikhta hai, par bhool jaata hai ki pehle kaun aaya.
- **`free.sort()`.** Function ke bina ye numbers ko text ki tarah compare karta hai, aur seat 10 seat 2 se pehle aa jaati hai. `free` ko alag list rakhna ho to `free.sort((a, b) => a - b)` likho.

## Poora solution

[[code-tabs]]
