## Idea

Request ek line se shuru hoti hai: `GET /books?shelf=Science`. **Method** batata hai ki poochne wala kya karna chahta hai, **path** batata hai kiske saath, aur **query** us baare me aur batati hai. Bina framework ka server inhi hisson par sawaalon ki ek kataar hai, aur har sawaal jawab ko khatam kar sakta hai.

## Ek-ek kadam

**1. Address ko hisson me baanto.** `req.url` bina host ka text hai. `URL` sirf poore address padhta hai, isliye use poora karne ke liye ek host dete hain:

```js
const { pathname, searchParams } = new URL(req.url, "http://localhost");
```

Ab query ho ya na ho, `pathname` `/books` hi hai.

**2. Pehle address, phir method.** `404` kehta hai "yahan kuch nahi hai". `405` kehta hai "yahan kuch hai, par is method ke liye nahi", aur `Allow` un methods ke naam deta hai jo chalte hain. Isliye method se pehle address pata hona chahiye.

**3. Shelf ke teen case.** Naam hi na ho to `get` `null` deta hai, khaali ho to `""`. Dono falsy hain, par matlab alag hai: "main kisi shelf ke baare me nahi pooch raha" aur "main shelf chunna bhool gaya".

**4. Nishaan.** Query me space `+` ya `%20` ban kar chalta hai, asli `+` `%2B` ban kar, aur Hindi ka ek letter teen code ban kar. Aapke compare karne se pehle `searchParams` ye sab wapas badal chuka hota hai.

**5. Header.** Koi `X-Card` likhe ya `x-card`, header ek hi hai. Node naam chhote letters me rakhta hai, isliye poochne ka ek hi tareeka hai: `req.headers["x-card"]`.

Chhota function `send` status, type aur body ek hi jagah likhta hai. Koi jawab apna content-type bhool nahi sakta.

## Aam galtiyan

- **`req.url === "/books"`.** Ye tabhi tak sach hai jab tak koi query na bheje.
- **`split("=")` aur `decodeURIComponent`.** Ye `%20` ko space banata hai par `+` ko waisa hi chhod deta hai, aur `New+arrivals` ko kuch nahi milta.
- **`if (!shelf)`.** Ye gayab aur khaali shelf ko ek hi maan leta hai.

## Poora solution

[[code-tabs]]
