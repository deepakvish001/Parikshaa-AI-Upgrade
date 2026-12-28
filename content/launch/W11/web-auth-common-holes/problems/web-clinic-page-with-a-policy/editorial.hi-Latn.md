## Idea

Escaping pehli deewar hai. Par kabhi ek jagah chhoot jaati hai, ya HTML ko waise hi aana hota hai, jaise yahan salah. Tab browser hamari script aur paraayi script me fark nahi kar sakta. **Content-Security-Policy** (CSP) use ek nishaan deti hai: ek word, jo har jawab me naya hai aur header me hai **aur** hamare script tags me bhi. Ise **nonce** kehte hain. Paraayi script likhne wala ise jaan hi nahi sakta tha.

## Ek-ek kadam

**1. Sabse pehle.** Middleware `express.static` se bhi pehle hai aur routes se bhi. Wahan lage headers jawab par rehte hain, use poora koi bhi kare: page, file, `404` ya error handler.

**2. Har jawab ka ek word.**

```js
res.locals.nonce = newNonce();
```

`res.locals` utni hi der rehta hai jitni der ye jawab. Word shuru me ek hi baar bane, to use kisi bhi page par padha ja sakta hai, aur phir uski koi keemat nahi. Isi wajah se saanjhe cache ko aisa page nahi rakhna chahiye.

**3. Haath se do.** `ourScript(nonce, code)` tag sirf hamari file ke code ke liye likhta hai. Bane hue page me `replace` se word daaloge, to wo paraayi script ko bhi mil jaayega.

**4. Attributes me code nahi.** `onclick="…"` nonce nahi le sakta, isliye browser use rok deta hai. Button ko `id` milta hai, aur hamari script sunti hai:

```js
document.querySelector("#print").addEventListener("click", () => window.print());
```

**5. Baaki niyam.** `default-src` zyadatar chhoote hue niyamon ki jagah leta hai, par `base-uri`, `form-action` aur `frame-ancestors` ki nahi. `base-uri 'none'` us `<base>` ko rokta hai jo hamare chhote addresses ko doosri site par mod de. `form-action` hamare forms ko ghar me rakhta hai. `frame-ancestors` batata hai ki hume frame me kaun dikha sakta hai; warna koi page hamare page ko chhupa kar apne buttons ke neeche rakh sakta hai (**clickjacking**). `X-Frame-Options` yahi baat purane browsers ko kehta hai, aur kisi ek doosri site ko nahi jaanta, isliye `/widget` uske bina jaata hai.

**6. Address bhi raaz hai.** `/visit?ticket=…` agli request ke `Referer` header me hota hai. `same-origin` se koi doosri site use nahi dekhti. `no-referrer` aur sakht hai, par tab browser hamare apne forms ke saath bhi `Origin: null` bhejta hai, aur `Origin` padhne wala CSRF guard unhe mana kar deta hai.

## Aam galtiyan

- **`'unsafe-inline'`.** Sab phir shaant, kyunki sab kuch phir chal sakta hai.
- **`req.url` se milana.** Usme `?day=…` bhi hota hai; `req.path` me nahi.
- **Deewar ko ghar samajhna.** CSP chhed ko theek nahi karti; salah ko saaf karna phir bhi zaroori hai.

Kaam par `helmet` aise headers lagata hai. Nayi policy pehle `Content-Security-Policy-Report-Only` ke roop me jaati hai: kuch rukta nahi, par pata chal jaata hai ki kya rukta.

## Poora solution

[[code-tabs]]
