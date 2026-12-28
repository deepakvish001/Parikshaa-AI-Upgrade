## Idea

Jo baat routes ke poore group par laagu ho, wo **ek hi baar, group ke darwaze par** likhi jaani chahiye. `Router` ka apna `use` hota hai: jo wahan sabse pehle khada hai wo is router me aane wali har request ko dekhta hai, aur kisi aur request ko nahi. Isliye key ka sawaal address compare karne ka nahi hai. Sawaal ye hai ki function kahan khada hai.

## Ek-ek kadam

**1. Darwaza.** `office.js` me sabse pehle:

```js
office.use((req, res, next) => {
  if (req.get("x-office-key") !== process.env.OFFICE_KEY) {
    return res.status(401).json({ error: "Office key needed" });
  }
  calls += 1;
  next();
});
```

`req.get` header ke naam me capital letters ki parwah nahi karta. Ginti check ke baad hai, isliye mana ki gayi request us tak pahunchti hi nahi.

**2. Jo address hai hi nahi.** Darwaza routes se pehle hai, isliye `/office/secrets` tabhi mana ho jaata hai, isse pehle ki koi dekhe ki wo hai ya nahi. Sahi key ke saath koi office route match nahi karta, request router se bahar aati hai aur `server.js` ke aakhri function tak pahunchti hai, jo 404 deta hai.

**3. Lagana.** `app.use("/office", office)` us aakhri function se pehle aata hai. Express `/office` ko path ke poore tukde ki tarah match karta hai, isliye `/office-hours` andar nahi jaata; aur capital letters ko nahi dekhta, isliye `/OFFICE/dues` jaata hai.

## Address khud compare kyun na karein

Poori app ke aage `req.path.startsWith("/office/")` jaisa check **apne** niyam se tay karta hai ki office kya hai, jabki routes Express ke niyam se milte hain. Jahan dono alag hue, wahan chhed hai: `/OFFICE/dues` check se ajnabi ki tarah nikal jaata hai aur phir bhi serve hota hai. Asli systems is tarah khole gaye hain. Jab routes dene wala router hi unki raksha bhi kare, to niyam ek hi hota hai.

## Aam galtiyan

- **Key wale router ko root par lagana**, `app.use(office)` se. Jis request ka jawab kisi ne nahi diya wo sab andar aa jaati hai, isliye `/tea` ko 404 ki jagah 401 milta hai.
- **Har route par alag check likhna.** Ye tab tak chalta hai jab tak koi naya route jodkar use bhool na jaaye. Aur anjaan office address 404 bolta hai, jisse ajnabi ko pata chalta hai ki kya maujood hai.
- **Check se pehle ginna.** Tab ajnabi bhi number badha dete hain.

## Poora solution

[[code-tabs]]
