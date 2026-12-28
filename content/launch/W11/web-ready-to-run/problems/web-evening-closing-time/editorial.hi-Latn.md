## Idea

Dukaan ek tay order me band hoti hai: darwaza band karo, jo andar hain unhe nibtao, khaata rakho, batti bujhao. Server bhi yahi karta hai. Order badla to kisi ka kuch kho jaata hai. Aur deewar par ghadi bhi hai, kyunki jisne `SIGTERM` bheja wo hamesha intezaar nahi karta. Kuch second baad `SIGKILL` aata hai, aur use koi program sun nahi sakta.

## Ek-ek kadam

**1. Darwaza.** `server.close(callback)` turant sunna band karta hai. Callback tab aata hai jab **aakhri line** chali jaaye, isliye uske upar ka promise matlab "sab nibat gaye":

```js
const everyoneServed = new Promise((resolve) => server.close(resolve));
```

**2. Lines jo khuli rehti hain.** `server.close` un lines ko bhi chhod deta hai jo us pal khaali hain. Par jo line tab busy thi wo baad me khaali hoti hai, aur Node use kuch second aur khula rakhta hai, shayad browser phir pooche. Isliye chal rahi requests gino. Band karte waqt ginti 0 ho jaaye to `server.closeAllConnections()` call karo. Koi beech me nahi katta, kyunki kisi ka kaam chal hi nahi raha.

**3. Database callers ke baad.** Label apne aakhri kadam me khaate me likhta hai. Khaata usse pehle band kiya to label gaya.

**4. Limit sab par hai.** Timer sabse pehle shuru karo, aur use kabhi clear mat karo. Paper jam, so gaya caller, jawab na dene wala database: har ek exit code 1 par khatam hota hai. Dekhne wale ko wo code batata hai ki kuch beech me kata.

**5. Doosra signal.** Ek flag use lauta deta hai.

## Aam galtiyan

- **`process.once`.** Pehle signal ke baad koi sunta hi nahi. Tab doosra signal wahi karta hai jo uska default hai: program ko wahin khatam.
- **Server aur database ke liye `Promise.all`.** Tez lagta hai, par asli baat order hi thi.
- **Pehli line me `process.exit(0)`.** Yahi kahani ka aadha label hai.

Jo kaam jawab bhejne ke baad chalta rehta hai (ek `202`), wo is ginti me nahi hai. Uske promises ek set me rakho aur unka bhi intezaar karo. Aur band hona shuru hote hi `/ready` ko na kehna chahiye.

## Poora solution

[[code-tabs]]
