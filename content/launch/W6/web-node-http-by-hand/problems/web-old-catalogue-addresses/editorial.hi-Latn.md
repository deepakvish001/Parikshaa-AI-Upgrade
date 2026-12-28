## Idea

Redirect bina content ka jawab hai: "yahan nahi, wahan". Status batata hai kitne samay ke liye, `Location` batata hai kahan. Phir browser khud ek **doosri request** bhejta hai. Aapke server ka kaam pehli ke saath hi poora ho gaya, aur galti yahin hoti hai: function jawab de chuka hai, par abhi chal raha hai.

## Ek-ek kadam

**1. Ek chhota function.** Teeno redirect ka shape ek hi hai:

```js
function redirect(res, status, location) {
  res.writeHead(status, { location });
  res.end();
}
```

**2. Jawab ke baad niklo.** `res.end()` jawab ko khatam karta hai, aapke function ko nahi. Agli line bhi chalti hai. Isliye har redirect `return` ke saath likha hai:

```js
if (pathname === "/search.php") return redirect(res, 301, `/search${search}`);
```

Iske bina `newCatalogue` doosri baar head likhta hai. Node `ERR_HTTP_HEADERS_SENT` throw karta hai, use koi catch nahi karta, aur server gir jaata hai. Pehle visitor ko kuch pata nahi chalta, agle ko wahan koi nahi milta.

**3. Hamesha ke liye ya aaj ke liye.** Browser `301` ko yaad rakh sakta hai aur agli baar aapse pooche bina naye address par ja sakta hai. Card ke number ke liye ye sahi hai. Book of the day ke saath wo kal bhi aaj ki kitaab dikhata, isliye use `302` milta hai.

**4. Query jaisi hai waisi.** `search` question mark se aage ka text hai, ya khaali. Wo abhi bhi code me hai, `%26` samet, isliye bina chhue naye address me ja sakta hai.

**5. Anjaan number.** `Map.get` `undefined` deta hai. Address banane se pehle poocho.

## Aam galtiyan

- **`return` nahi.** Browser me redirect ekdum sahi dikhta hai, aur log server ke girne se bhara hota hai.
- **Query ko `searchParams` se dobara banana.** `get` code hata chuka hota hai. Ab words ke andar ka `&` query ko do hisson me kaat deta hai.
- **Sabke liye `301`.** Ise wapas nahi bula sakte: jin browsers ko ye yaad hai, wo ab aapse poochte hi nahi.

Kaam par aapko `308` aur `307` bhi milenge. Ye `301` aur `302` hi hain, is vaade ke saath ki `POST` `POST` hi rahega.

## Poora solution

[[code-tabs]]
