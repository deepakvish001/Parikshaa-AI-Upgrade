## Idea

`express.json()` har body se aapke route se pehle milta hai, aur teeno galtiyan wo pehle se jaanta hai. Bas batata do tareekon se hai:

- **Type koi aur hai:** wo body ko chhuta nahi aur request ko aage jaane deta hai. Tab `req.body` `undefined` hota hai.
- **Bahut badi ya tooti hui:** wo ruk jaata hai, aur Express aapke routes chhod kar seedha chaar parameters wale function par jaata hai.

Isliye naapne ya padhne wala code aapko nahi likhna. `express.json()` jo batata hai, use aap aise jawab me badalte ho jo office ke kaam aaye.

## Ek-ek kadam

**1. Limit.** `express.json({ limit: 2048 })` bytes ko aate-aate ginta hai. Iske bina limit 100 kB hai.

**2. Type.** `POST` route me `undefined` ka matlab hai ki body kisi ne padhi hi nahi: `415`. Ye apne aap sabse pehle aata hai, kyunki doosre type ki body na naapi jaati hai na padhi jaati hai.

**3. Do errors.** `err.type` ek tay shabd hai: `"entity.too.large"` ya `"entity.parse.failed"`. `413` ya `400` do, aur baaki sab ke liye `500` rehne do.

## Aam galtiyan

- **Header ko `===` se compare karna.** `application/json; charset=utf-8` bhi JSON hai, aur bahut se programs yahi bhejte hain.
- **Har type padh lena, phir type poochhna.** Ab bade text ko `413` milta hai, aur office use bekaar me chhota karta hai.
- **`JSON.stringify(req.body).length`** akshar ginta hai, bytes nahi, aur spaces bhool jaata hai. Badi body tab tak padhi bhi ja chuki hoti hai.
- **Aakhri function me teen parameters.** Tab Express use aam function samajhta hai, aur errors uske paas se nikal jaate hain.

## Poora solution

[[code-tabs]]
