## Idea

Sirf Node ke saath ek hi function ko **har** request milti hai, aur aap `if` se pata karte ho ki kya maanga gaya. Express me aap iski jagah **routes** ki list banate ho. Route matlab ek method, ek address aur ek function. Express request ko dekhta hai aur jo function fit ho use chalata hai.

## Ek-ek kadam

**1. App.** `express()` server ke routes ki list banata hai, jo abhi khaali hai. Rivaaj se iska naam `app` hota hai.

**2. Route.** Ye ek vaakya ki tarah padha jaata hai: `GET /hours` aaye to ye karo.

```js
app.get("/hours", (req, res) => {
  res.send("Open 8 am to 8 pm, closed on Monday");
});
```

Haath se yahi jawab zyada lines leta hai, aur har line bhooli ja sakti hai:

```js
if (req.method === "GET" && url.pathname === "/hours") {
  res.writeHead(200, { "content-type": "text/html; charset=utf-8" });
  res.end("Open 8 am to 8 pm, closed on Monday");
}
```

`req` aur `res` ab bhi Node ke apne objects hain, isliye jo aap unke baare me jaante ho wo sab chalta hai. Express unme bas kuch jodta hai, aur `res.send` aisi hi ek cheez hai.

**3. Listen.** `app.listen(process.env.PORT)` `http` server banata aur chalu karta hai. Port bahar se aata hai, kyunki kaunsa port khaali hai ye program chalane wali machine tay karti hai.

**4. Baaki muft.** Query route ke address ka hissa nahi hoti, isliye `/hours?from=poster` ko wahi route milta hai. Koi route fit na ho to Express khud `404` deta hai.

## Aam galtiyan

- **Aadat se `res.end`.** Text pahunch jaata hai, par content type ke bina, isliye browser ko andaaza lagana padta hai. `res.send` jo `charset` likhta hai, wahi `₹` ko bhi sahi rakhta hai.
- **Route ke liye `app.use`.** Ye har method leta hai, aur `/hours` ke saath `/hours/today` bhi. Jo page padha jaata hai uske liye `app.get`.
- **Pakka port,** jaise `app.listen(3000)`. Ye ghar par chalta hai, aur kahin nahi.

## Poora solution

[[code-tabs]]
