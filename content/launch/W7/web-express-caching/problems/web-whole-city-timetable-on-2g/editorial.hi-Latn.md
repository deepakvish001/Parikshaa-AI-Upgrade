## Idea

Timetable me wahi words baar baar aate hain. gzip dohraaye hue tukde ko ek baar likhta hai aur phir usi ki taraf ishaara karta hai, isliye text bahut chhota ho jaata hai. Par pack karne me kaam lagta hai, har baar fayda nahi hota, aur har caller use khol nahi sakta. Isliye function ka zyada hissa isi par hai ki kab **nahi** karna.

## Ek-ek kadam

**1. Jawab ke baare me sawaal.** Kya ye text hai, aur kya kaafi bada hai? PNG ya JPG andar se pehle hi pack hoti hai, aur bilkul chhota jawab to bada bhi ho sakta hai. `Buffer.byteLength(body)` text aur Buffer dono ke bytes ginta hai; `body.length` text ke letters ginta.

**2. `Vary`.** Yahan se ek hi address par do callers ko alag bytes mil sakte hain. Caller ko dekhne se pehle ye bata do:

```js
res.vary("Accept-Encoding");
if (!req.acceptsEncodings("gzip")) return res.send(body);
```

`acceptsEncodings` poora header padhta hai, `q` values ke saath.

**3. Pack karo aur bhejo.**

```js
res.set("Content-Encoding", "gzip").send(await pack(body));
```

`pack` wahi `node:zlib` ka `gzip` hai, promise bana hua. Ye main thread ke bagal me chalta hai; `gzipSync` baaki sab callers ko rok deta. `res.send` ko Buffer milta hai aur wo `Content-Length` usi se set karta hai.

## Aam galtiyan

- **`Vary` sirf pack hue jawab par.** Jis cache ne pehle bina pack wala dekha, wo sabko wahi deta hai, aur bachat khatam.
- **`includes("gzip")`.** Ye `gzip;q=0` me bhi mil jaata hai, jo saaf mana hai.
- **Poora `image/` chhod dena.** SVG ek text hai, aur text ki tarah hi chhota hota hai.
- **Text ka `Content-Length`.** Caller un bytes ka intezaar karta hai jo kabhi nahi aate, aur jawab toota hua maana jaata hai. `createGzip()` ko `res` me pipe karna tab sahi hai jab body memory ke liye bahut badi ho, par usme `Content-Length` jaata hi nahi, aur phone ye nahi dikha sakta ki kitna baaki hai.

**Kya pack nahi karna:** aisa jawab jisme koi secret ho aur saath me caller ke chune hue words. Size dekh dekhkar attacker secret ka ek ek letter guess kar sakta hai; is attack ka naam BREACH hai.

Kaam ki jagah ye `compression` package karta hai, ya aage khada server, jaise nginx.

## Poora solution

[[code-tabs]]
