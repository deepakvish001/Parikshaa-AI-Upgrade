## Idea

API me bahut saare routes hote hain, aur koi bhi fail ho sakta hai. Har route gadbad ka jawab apne hisaab se likhe, to jaldi hi paanch tarah ke jawab ho jaate hain, aur unme se ek zaroorat se zyada bol deta hai. Isliye kaam do hisson me baanto:

1. Jis route ko error mile, wo use **aage de deta hai**, bas: `next(error)`.
2. File ke ant me **ek** function har error ko jawab me badalta hai.

## Ek-ek kadam

**1. Aage do.** Khaali `next()` ka matlab hai "agle function par jao". `next(error)` ka matlab hai "kuch gadbad hai": ab Express bache hue saare routes chhod deta hai aur error handler dhoondhta hai.

```js
if (error) return next(error);
```

`return` zaroori hai. Uske bina function aage `res.json(…)` tak chala jaata hai, jabki sheet hai hi nahi.

**2. Char parameters.** Express ko kaise pata ki ye error handler hai, aam middleware nahi? Wo parameters ginta hai. Char matlab error handler:

```js
app.use((error, req, res, next) => {
  console.error(error);
  res.status(500).json({ error: "Something went wrong" });
});
```

Yahan `next` ka use nahi hota, phir bhi use likhna padta hai. Teen likhe to Express is function ko aam middleware samajhta hai aur use `req, res, next` deta hai. Tab aapka `error` asal me request hota hai.

**3. Saare routes ke baad.** Express file ke functions ko upar se neeche dekhta hai, aur haath me error ho to **jahan hai wahin se aage** badhta hai. Peeche kabhi nahi mudta. Routes ke upar khada handler to pehle hi nikal chuka hota hai. Starter me yahi galti thi.

**4. Do padhne wale.** Caller ko ek chhota text milta hai jo andar ki koi baat nahi batata. Poora error `console.error` me jaata hai, us insaan ke liye jise ise theek karna hai.

Anjaan address Express ke liye error nahi hai. Koi route nahi milta, to wo khud `404` deta hai, aur error handler call nahi hota.

## Aam galtiyan

- **Handler me teen parameters.** Express is par kuch nahi bolta. HTML page bas wahin rehta hai, aur ab anjaan address ko bhi `500` milta hai.
- **`res.json({ error: error.message })`.** Status `200` hai, isliye board gadbad ko hi sheet samajh leta hai. Aur message me file ka tukda hota hai, ya aapke server par uska path.
- **Handler me `status(500)` ke bina `res.json(…)`.** Words sahi hain, par program sabse pehle status padhta hai.
- **Handler ke neeche naya route jod dena.** Uske errors ko phir HTML page milega. Handler hamesha sabse aakhir me.

## Poora solution

[[code-tabs]]
