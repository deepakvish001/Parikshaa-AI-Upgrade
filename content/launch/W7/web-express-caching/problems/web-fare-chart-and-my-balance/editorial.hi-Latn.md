## Idea

Jawab ki copy do tarah ki jagah par ruk sakti hai: ek insaan ke browser me, aur ek **shared cache** me jo bahut saare logon aur server ke beech baitha hai. `Cache-Control` dono ko batata hai ki kya karna allowed hai. Isliye har jawab se do sawaal poochho: ye kiska hai, aur padhte waqt kitna purana chal jaayega?

## Ek-ek kadam

**1. Fare chart** sabke liye same hai aur kam badalta hai: `public, max-age=3600`. Ek ghante tak phone poochhta bhi nahi.

**2. Balance** ek hi insaan ka hai. `private` use shared cache se bahar rakhta hai; us passenger ka apna browser use ek minute tak chala sakta hai.

**3. Live jagah** ek pal baad galat ho jaati hai: `no-store`, koi copy nahi.

**4. Files.** Build tool contents ka hash naam me daal deta hai. Naye contents ka naam bhi naya hota hai, isliye purana naam saal bhar rakha ja sakta hai. `index.html` ka naam wahi rehta hai aur wo nayi files ka pata deta hai, isliye uske baare me har baar poochhna zaroori hai. `express.static` me hum har file ke liye alag chun sakte hain:

```js
setHeaders(res, path) {
  res.set("Cache-Control", HASHED.test(basename(path)) ? "public, max-age=31536000, immutable" : "no-cache");
}
```

`basename` zaroori hai: project ke upar wale kisi folder ka naam bhi aisa ho sakta hai.

**5. Errors.** Ek hi `notFound` function har 404 ko `no-store` ke saath bhejta hai. Wahi sabse aakhir me bhi khada hai, un address ke liye jinhe koi route nahi jaanta.

## Aam galtiyan

- **`no-cache` ko "mat rakho" samajhna.** Iska matlab hai "rakho, par har use se pehle mujhse poochho". "Mat rakho" `no-store` hai.
- **Route ki pehli line me header laga dena.** 404 ke saath bhi wahi chala jaata hai, aur ek pal baad kharida pass ek minute tak gayab dikhta hai.
- **Page chhodkar sab files ko ek saal.** `notice.txt` me hash nahi hai. Phone ne use saal bhar ke liye rakh liya to server use wapas nahi bula sakta.
- **Kisi ke apne jawab par `public`.** Ek laptop ke har test me sab theek lagta hai, aur shared cache ke peeche kisi aur ka balance dikh jaata hai.

Kaam ki jagah CDN aisa hi shared cache hota hai, aur wo yahi header padhta hai.

## Poora solution

[[code-tabs]]
