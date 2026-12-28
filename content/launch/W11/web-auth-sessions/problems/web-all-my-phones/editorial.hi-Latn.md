## Idea

Jo logins person ko dikhte hi nahi, unhe wo bacha nahi sakta. Devices ki list unhe saamne laati hai, aur ek button bika hua phone band kar deta hai. Par yeh page khud bhi ek naya nishana hai: yeh secrets ki baat karta hai, aur logon ko bahar kar sakta hai. Isliye har route ke saath do sawaal poocho. **Jawab kya bata deta hai? Yeh kiske sessions ko chhoo sakta hai?**

## Ek-ek kadam

**1. Sirf mere.** Ek helper chaaron routes ke liye doosre sawaal ka jawab deta hai:

```js
const mine = (req) => [...sessions].filter(([, one]) => one.personId === req.session.personId);
```

Path me aayi id sirf ek farmaish hai. Use person ke apne sessions me dhoondha jaata hai, isliye padosi ki id nahi milti, theek waise hi jaise wo id jo kabhi thi hi nahi. Dono ke liye wahi `404` kisi ko nahi batata ki padosi ka session wahan hai.

**2. Doosra naam.** Cookie me `HttpOnly` isliye hai ki page ki koi script secret id na padh sake. List use bhej de, to har script padh sakti hai. Jo naam dikhaya ja sakta hai wo secret id ka SHA-256 hai: hamesha wahi, aur usse wapas koi nahi ja sakta. Session me rakha ek random naam bhi utna hi achha hai.

**3. Baaki khatam karo.** `mine` par chalo aur `req.sid` ko chhod do.

**4. Naya password.** Log password isliye badalte hain ki unhe dar hai ki koi aur andar hai. Jo chor logged in hai use ab password nahi, sirf session chahiye. Isliye saare sessions khatam hote hain, aur is device ko naya milta hai. Uski id bhi nayi hai, kyunki ho sakta hai chor ke paas isi cookie ki copy ho.

Yeh tab karo jab `changePassword` `true` de chuka ho. Sessions pehle khatam kiye, to galat `current` bhi sabko bewajah logout kar dega.

## Aam galtiyan

- **Public id me 1, 2, 3.** Pehla khatam hota hai to baaki upar khisak jaate hain, aur agla button galat phone ko band karta hai.
- **"Baaki" ke liye `sessions.clear()`.** Apni machine par aap akele person ho, isliye lagta hai ki chal raha hai.
- **Device ke naam se khatam karna.** Do phones ka naam "Phone" ho sakta hai.

Kaam par sessions database me hote hain, person par index ke saath, taaki koi un sab par na chale. Asli server device ka naam `User-Agent` header se leta hai, andaaze se jagah bhi batata hai, aur password badalne ke baad mail bhejta hai.

## Poora solution

[[code-tabs]]
