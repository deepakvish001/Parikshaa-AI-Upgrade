## Sochne ka tareeka

Desk do kaam karta hai: jawab deta hai, aur ek doosri service se kuch karne ko kehta hai. Jawab tumhare test tak aata hai. SMS nahi: wo kisi anjaan ke phone par jaata hai, aur paise lagte hain. Isliye sirf jawab dekhne wala test aadha kaam hi dekhta hai.

Raasta app ki pehli line me hai: `createApp({ sms })`. App service ko khud nahi laata, wo use **di jaati hai**. To test usi shape ki koi aur cheez de sakta hai: ek stand-in.

## Stand-in jo yaad rakhta hai

```js
const send = mock.fn(async () => {});
const desk = await openDesk(t, { send });
```

`mock.fn` aisa function banata hai jo har call note karta hai. Baad me usse do sawaal pooch sakte ho:

```js
assert.equal(send.mock.callCount(), 1);
assert.deepEqual(send.mock.calls[0].arguments, ["90000 00042", "MDU-42 was given to Meena"]);
```

**Kitni baar** se doosra SMS pakda jaata hai, aur wo bhi jo jaana hi nahi chahiye tha. **Kiske saath** se galat naam ya galat phone pakda jaata hai. Har test me naya stand-in banao, warna ginti me pichhle tests ki calls bhi hongi.

## Kuch nahi hua

Jin requests ko mana kiya jaata hai, unke liye zaroori number 0 hai. Status 400 ya 409 ise sabit nahi karta: ho sakta hai desk pehle bhej de aur baad me mana kare. Status **aur** ginti, dono dekho.

## Kharab din

Asli service kisi din band hogi, aur wo din tum mangwa nahi sakte. Stand-in ka wo din jab chaho tab:

```js
const send = mock.fn(async () => {
  throw new Error("the SMS service is down");
});
```

Ab teen cheezein bigad sakti hain: desk 500 jawab de, kuch gaya hi nahi phir bhi `smsSent: true` kahe, ya delivery wapas le le. Isliye status dekho, `smsSent` dekho, aur `GET` se parcel ko ek baar phir dekho. Ho sakta hai `POST` ka jawab sahi lage aur parcel phir se raaste me ho.

## Aam galtiyan

- **Asli service "bas ek baar".** Tests din me kai baar chalte hain, aur har run bill par chadhta hai.
- **Sirf ginna.** Galat shabdon wali ek call bhi ek hi call hai.
- **Stand-in ko hi test karna.** `send` ko khud call karke dekhna ki wo call hua, desk ke baare me kuch nahi batata.

Stand-in ki bhi ek seema hai: wo dikhata hai ki desk sahi maangta hai, ye nahi ki asli service samajhti hai. Wo teams alag se dekhti hain, haath se ya test account se.

## Poora solution

[[code-tabs]]
