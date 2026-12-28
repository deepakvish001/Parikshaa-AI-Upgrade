## Humne kya dekha

Page kehta hai "Could not book", aur bas. Ye page ke apne words hain, har tarah ki gadbad ke liye ek hi. Humein unke peeche ke words chahiye. Network panel kholo, **Book** ek baar dabao, aur nayi line padho:

```
POST /api/booking   404
{"error":"No such address: POST /api/booking"}
```

## Agla sawaal

**Pehle status.** Jo request kuch save karti hai, us par `404` bada ishaara hai. Liya hua hour `409` hota, naam nahi to `400`, server toota to `500`. Yahan kisi booking ko mana nahi kiya gaya. Request us code tak pahunchi hi nahi jo book karta hai.

**Phir body.** Wo dohraati hai ki kya maanga gaya: ek method aur ek address. Use table ki row ke saath rakho:

```
asked     POST /api/booking
offered   POST /api/bookings
```

Ek letter kam hai. Board isliye load hota hai kyunki wo `/api/bookings` maangta hai, `s` ke saath.

**Ab doosra button.** Ye mat maan lo ki wahan bhi wahi letter hoga. Farida ke naam par **Give back** dabao aur phir dekho:

```
POST /api/bookings/3   404
{"error":"No such address: POST /api/bookings/3"}
```

Ye address sahi hai. Uske aage ka word sahi nahi: server hour ko `DELETE` par wapas leta hai. Server ke liye method aur address milkar darwaaze ka naam bante hain. `POST /api/bookings/3` aur `DELETE /api/bookings/3` do alag darwaaze hain, aur pehla wala hai hi nahi.

## Kahan tha

Dono `public/nets.js` me hain. Page ke paas ek chhota helper hai jo hamesha `POST` bhejta hai, aur **Give back** button bhi usi ko use karta hai. Ab helper method bhi leta hai:

```js
const response = await send("POST", "/api/bookings", { net, hour, name });
```

```js
const response = await send("DELETE", `/api/bookings/${id}`);
```

Page badalta hai, server nahi, kyunki phone app saabit karta hai ki server sahi hai, aur wo inhi addresses par jaata hai.

## Jo repair sirf sahi lagte hain

- **Server ko page wala address dena.** `app.use("/api/booking", …)` aur page chal gaya. Ab phone app ko har cheez par `404` milta hai. Dono address dene se aaj sab khush hain, par uske baad ek cheez ke do naam sambhalne padte hain.
- **Booking theek karke ghar jaana.** Dono button ek hi status dikhate hain, par wajah alag hai. Letter theek hone ke baad bhi **Give back** nahi chalta.
- **`if (!response.ok)` hata dena,** kyunki wo "hamesha na kehta hai". Wahi ek line sach bol rahi thi. Uske bina page tab bhi `Booked` kehta hai jab phone app ne ek pal pehle wo hour le liya ho.

## Agli baar jaldi kaise dikhe

Network panel ki line ko left se right padho: method, address, status, aur phir body. `404` ke saath HTML ya "no such address" ho to darwaaza hai hi nahi; `404` ke saath "No such booking" ho to darwaaza hai, par wo cheez nahi hai.

Server tab madad karta hai jab uska aakhri handler bataaye ki kya maanga gaya tha, jaise yahan. Aur page ko har address ek hi baar likhna chahiye, script me sabse upar, taaki letter ek hi jagah chhoot sake.

[[code-tabs]]
