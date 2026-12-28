## Idea

Ek error ke **do padhne wale** hain. Caller ko itna jaanna hai ki kuch toota hai, aur madad maangte waqt kya bole. Hame sab kuch chahiye: kahan, kyun, aur uske neeche kya tha. Reference dono ko jodta hai. Anjaan aadmi ke liye uska koi matlab nahi, aur hame wo log ki sahi lines tak le jaata hai.

## Ek-ek kadam

**1. Inkaar pehle nikal jaate hain.** "There is no water point 9" caller ke liye hi likha gaya tha, aur kuch toota nahi hai. Isliye jawab jaata hai, log nahi hota. Typing ki galtiyon se bhara log us ek asli fault ko chhupa deta hai. Toote JSON par parser ka `400` bhi isi raaste nikalta hai, kyunki uske paas bhi `status` hai.

**2. Har fault ka ek reference.** `node:crypto` ke `randomUUID()` ko na counter chahiye, na memory, isliye restart purana reference wapas nahi la sakta. Ise ek baar banao, aur dono jagah wahi variable use karo.

**3. Poora error log me.**

```js
console.error("[%s] %s %s", ref, req.method, req.originalUrl, err);
```

Yahan `err` apne aap me ek alag argument hai, isliye Node use poora print karta hai: message, stack, aur uske neeche `[cause]`. "Could not save the complaint" batata hai kahan. Cause, yaani bhari hui disk, batata hai kyun. Text ya sada object jaisa hai waisa print hota hai.

**4. Caller ko lagbhag kuch nahi.** Stack hamare folders aur packages dikhata hai. Hamla karne wale ke liye wo ek naksha hai.

**5. Kya-kya throw ho sakta hai.** Kuch bhi. Route ka promise `null` se reject ho to Express 5 ek `Error` aage bhejta hai jiska message `Rejected promise` hai, isliye wahan `err.status` padhna safe hai. Text ka bhi koi `status` nahi hota, to wo neeche `500` tak pahunch jaata hai.

## Aam galtiyan

- **Log me `err.stack`.** Usme message hota hai, par cause nahi. Text ke liye wo `undefined` hai.
- **`JSON.stringify(err)`** `{}` deta hai: message aur stack enumerable nahi hain.
- **Text ke andar `${err}`.** Sirf naam aur message bachta hai, aur sada object `[object Object]` ban jaata hai.
- **Pehle argument me address.** `console.error` wahan `%c` aur `%s` ko command samajhta hai. `/x?p=caf%c3%a9` jaisa address tab poore error ko nigal jaata hai. Address ke liye `%s` rakho, jaise upar hai, to ye ho hi nahi sakta.
- **Details "sirf development me".** Ek setting bhooli, aur sab ko dikhne lagti hain. Express ke apne error page par ye baat `NODE_ENV` hi tay karta hai.

Kaam par `pino` jaisa logger har entry ko JSON ki ek line me likhta hai, aur Sentry jaisi service unhe jama karti hai. Reference phir bhi rehta hai.

## Poora solution

[[code-tabs]]
