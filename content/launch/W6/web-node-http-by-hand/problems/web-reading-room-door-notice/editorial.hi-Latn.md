## Idea

Ab tak ke aapke programs apna kaam karke khatam ho jaate the. Server apna kaam **har baar karta hai jab koi poochta hai**. Aap `createServer` ko ek function dete ho; Node use sambhal kar rakhta hai aur har request par ek baar chalata hai. Isliye wo function "poora program" nahi, "ek jawab" hai.

## Ek-ek kadam

**1. Status.** Poochne wala sabse pehle ek number padhta hai. `200` matlab sab theek raha, `404` matlab is address par kuch nahi hai. Browser dono me wahi text dikha sakta hai, par koi doosra program ya search engine number par bharosa karta hai.

**2. Type.** Line par sirf bytes chalte hain. Poochne wale ko batana padta hai ki wo kya hain:

```js
res.writeHead(200, { "content-type": "text/plain; charset=utf-8" });
```

`text/plain` kehta hai "ise jaisa hai waisa dikhao". `charset=utf-8` batata hai ki bytes se letters kaise bante hain. UTF-8 me ₹ teen bytes ka hota hai. Jis browser ko ye bataya na jaaye, wo koi purana table maan sakta hai aur uski jagah teen ajeeb nishaan dikha sakta hai.

**3. End.** `res.end(notice)` text bhejta hai aur kehta hai "bas, itna hi tha". Iske bina poochne wala intezaar karta rehta hai, chahe aapka function kab ka khatam ho chuka ho.

**4. Port.** Ek machine par kai servers chal sakte hain, har ek apne port par. Kaun sa khaali hai ye machine jaanti hai, aap nahi, isliye use `process.env.PORT` se padhte hain.

Function `req` ko dekhta hi nahi. Isiliye har address ko wahi jawab milta hai.

## Aam galtiyan

- **Charset chhod dena.** Jab tak notice English me hai, sab sahi lagta hai. Pehla ₹ ya Hindi ka word galti dikha deta hai.
- **Jawab ke baad server band kar dena.** Tab pehla visitor notice padhta hai, aur doosre ko wahan koi nahi milta.
- **Words ko `server.js` me copy karna.** Librarian `notice.js` badalti hai, aur darwaze par purana notice hi rehta hai.

## Poora solution

[[code-tabs]]
